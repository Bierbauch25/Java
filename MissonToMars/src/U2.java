public class U2 extends Rocket {

    public U2() {
        cost = 120;
        weight = 18000;
        maxWeight = 290000;
        currentWeight = weight;
    }
    public boolean launch() {
        double chanceOfExplosion = 0.04 * ((double)
                (currentWeight - weight) / (maxWeight - weight));
        return chanceOfExplosion < Math.random();
    }
    public boolean land() {
        double chanceOfCrash = 0.08 * ((double)
                (currentWeight - weight) / (maxWeight - weight));
        return chanceOfCrash < Math.random();
    }
}
//Rocket cost = $120 Million
//Rocket weight = 18 Tonnes
//Max weight (with cargo) = 29 Tonnes
//Chance of launch explosion = 4% * (cargo carried / cargo limit)
//Chance of landing crash = 8% * (cargo carried / cargo limit)
