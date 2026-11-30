// Generates a random ride payload for each scenario iteration.
module.exports = {
  buildRide(userContext, events, done) {
    const places = ['Toulouse', 'Blagnac', 'Colomiers', 'Balma', 'Ramonville', 'Labege'];
    const pick = () => places[Math.floor(Math.random() * places.length)];

    userContext.vars.riderId = `r-${Math.floor(Math.random() * 100000)}`;
    userContext.vars.pickup = pick();
    userContext.vars.dropoff = pick();
    // 1..40 km, one decimal
    userContext.vars.distanceKm = Math.round((Math.random() * 39 + 1) * 10) / 10;
    return done();
  },
};
