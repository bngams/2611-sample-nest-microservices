// PM2 process manager for the hopla NestJS integrated monorepo.
//
// This file is plain JS executed by PM2 at load time, so we pick the dev/prod
// shape from NODE_ENV directly (PM2's `--env` only swaps env vars, it can't
// switch script/args/interpreter).
//
//   dev  (default) : each app runs `nest start <app> --watch`
//                    -> Nest does the TS compile + watch, PM2 supervises & splits logs.
//   prod (NODE_ENV=production) : PM2 runs the compiled dist/apps/<app>/main.js
//                    -> build first with `npm run build:all`.
//
// Usage:
//   npm run start:all        -> dev, watch mode
//   npm run start:all:prod   -> build:all then start compiled bundles
//   npm run stop:all | logs | status

const PROD = process.env.NODE_ENV === 'production';
const nest = './node_modules/.bin/nest';

// PM2 is a single global per-user daemon that identifies apps by name, so generic
// names like "gateway" collide with other projects already in PM2. We prefix every
// process with `hopla-` and put them in the `hopla` namespace so start/stop/logs
// can target only this repo (e.g. `pm2 delete hopla`, `pm2 logs hopla`).
const NAMESPACE = 'hopla';
const APPS = ['gateway', 'pricing', 'rides', 'invoicing'];

function devApp(name) {
  return {
    name: `hopla-${name}`,
    namespace: NAMESPACE,
    script: nest,
    args: `start ${name} --watch`, // the Nest CLI app name stays plain (gateway/pricing/rides)
    interpreter: 'none', // `nest` is an executable shim, not a .js file for node
    autorestart: true,
    watch: false, // Nest owns file-watching in dev; don't let PM2 double-watch.
  };
}

function prodApp(name) {
  return {
    name: `hopla-${name}`,
    namespace: NAMESPACE,
    script: `dist/apps/${name}/main.js`,
    interpreter: 'node',
    autorestart: true,
    watch: false,
    env: {
      NODE_ENV: 'production',
      // gateway is the only HTTP app; pricing/rides read their TCP ports from
      // @hopla/contracts PORTS (overridable via PRICING_PORT / RIDES_PORT).
      // Default matches PORTS.gateway (28700) to avoid clashing with other
      // local apps squatting on 3000.
      ...(name === 'gateway' ? { PORT: process.env.PORT ?? '28700' } : {}),
    },
  };
}

module.exports = {
  apps: APPS.map((name) => (PROD ? prodApp(name) : devApp(name))),
};
