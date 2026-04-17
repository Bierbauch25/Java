import java.io.FileNotFoundException;
import java.util.ArrayList;

public class Main {
    public static void main(String[] args) throws FileNotFoundException {
        System.out.println("Startet");

        Simulation simulation = new Simulation();

        ArrayList<Item> phase1Items = simulation.loadItems("phase-1.txt");
        System.out.println("Phase 1 geladen");
        ArrayList<Item> phase2Items = simulation.loadItems("phase-2.txt");
        System.out.println("Phase 2 geladen");
        ArrayList<Rocket> u1RocketsPhase1 = simulation.loadU1(phase1Items);
        ArrayList<Rocket> u1RocketsPhase2 = simulation.loadU1(phase2Items);

        ArrayList<Rocket> u2RocketsPhase1 = simulation.loadU2(phase1Items);
        ArrayList<Rocket> u2RocketsPhase2 = simulation.loadU2(phase2Items);
        System.out.println("Items geladen");

        int u1Budget = simulation.runSimulation(u1RocketsPhase1)
                + simulation.runSimulation(u1RocketsPhase2);
        int u2Budget = simulation.runSimulation(u2RocketsPhase1)
                + simulation.runSimulation(u2RocketsPhase2);

        System.out.println("U1 total budget: $" + u1Budget + " Million");
        System.out.println("U2 total budget: $" + u2Budget + " Million");
    }
}