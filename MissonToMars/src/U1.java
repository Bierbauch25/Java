public class U1 extends Rocket{

    public U1 () {
        cost = 100;
        weight = 100000;
        maxWeight = 180000;
        currentWeight = weight;
    }
    public boolean launch() {
        double chanceOfExplosion = 0.05 * ((double)
                (currentWeight - weight) / (maxWeight - weight));
        return chanceOfExplosion < Math.random();
    }
    public boolean land() {
        double chanceOfCrash = 0.01 * ((double)
                (currentWeight - weight) / (maxWeight - weight));
        return chanceOfCrash < Math.random();
    }
}
//Rocket cost = $100 Million
//Rocket weight = 10 Tonnes
//Max weight (with cargo) = 18 Tonnes
//Chance of launch explosion = 5% * (cargo carried / cargo limit)
//Chance of landing crash = 1% * (cargo carried / cargo limit)


