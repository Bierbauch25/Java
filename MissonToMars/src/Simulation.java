import java.io.File;
import java.io.FileNotFoundException;
import java.util.ArrayList;
import java.util.Scanner;


public class Simulation {
    public ArrayList<Item> loadItems(String fileName)
            throws FileNotFoundException {
        ArrayList<Item> items = new ArrayList<>();

        File file = new File(fileName);
        Scanner scanner = new Scanner(file);

        while (scanner.hasNextLine()) {
            String line = scanner.nextLine();
            String[] parts = line.split("=");

            String name = parts[0];
            int weight = Integer.parseInt(parts[1]);

            items.add(new Item(name, weight));
        }

        scanner.close();
        return items;
    }


    public ArrayList<Rocket> loadU1(ArrayList<Item> items) {
        ArrayList<Rocket> rockets = new ArrayList<>();
        U1 rocket = new U1();

        for (Item item : items) {
            if (rocket.canCarry(item)) {
                rocket.carry(item);
            } else {
                rockets.add(rocket);
                rocket = new U1();
                rocket.carry(item);
            }
        }

        rockets.add(rocket);
        return rockets;
    }


public ArrayList<Rocket> loadU2(ArrayList<Item> items) {
    ArrayList<Rocket> rockets = new ArrayList<>();
    U2 rocket = new U2();

    for (Item item : items) {
        if (rocket.canCarry(item)) {
            rocket.carry(item);
        } else {
            rockets.add(rocket);
            rocket = new U2();
            rocket.carry(item);
        }
    }

    rockets.add(rocket);
    return rockets;
}

public int runSimulation(ArrayList<Rocket> rockets) {
        int totalBudget = 0;

        for (Rocket rocket : rockets) {
            totalBudget += rocket.cost;

            while (!(rocket.launch() && rocket.land())) {
                totalBudget += rocket.cost;
            }
        }
        return totalBudget;
    }
}

