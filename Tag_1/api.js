const BASE_URL = "https://api.chucknorris.io/jokes/random";

export async function getBenutzer() {
    try {
        const response = await fetch(`${BASE_URL}`);


        if (response.ok) {

            const data = await response.json();
            return data;
        }

    } catch (error) {

        console.error("API-Fehler in getBenutzer:", error);
        return [];
    }
}

