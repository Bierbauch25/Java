public class Rocket implements Spaceship {    //fixed
        int cost;
        int weight;
        int maxWeight;
        int currentWeight;

        public boolean launch() {
        return true;
        }

        public boolean land() {
        return true;
        }

        public boolean canCarry(Item item) {
            return currentWeight + item.weight <= maxWeight;
        }

        public void carry(Item item) {
        currentWeight += item.weight;
    }
}

