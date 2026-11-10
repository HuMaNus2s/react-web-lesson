import { useEffect, useState } from "react";

export function Weather() {
    const [weatherData, setWeatherData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    useEffect(() => {
        async function useFetch() {
            try {
                const response = await fetch('https://api.open-meteo.com/v1/forecast?latitude=43.597&longitude=39.7248&hourly=temperature_2m');
                const data = await response.json();
                setWeatherData(data);
                setLoading(false);
                console.log(data)
                if (!response.ok) {
                    console.log(response.status);
                }
            }
            catch (err) {
                setError(err)
                console.error(err);
            } finally {
                setLoading(False) 
            }
        }
        useFetch();
    }, []);

    return (
        <>
            {weatherData}
        </>
    );
}

export default Weather;