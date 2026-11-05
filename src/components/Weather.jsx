import { useContext, useEffect, useState } from "react";

export async function WeatherProvider({children}) {

    const response = await fetch('https://api.open-meteo.com/v1/forecast?latitude=43.597&longitude=39.7248&hourly=temperature_2m');
    const data = await response.json();
    return (
        data
    )
}

export function useWeather() {

}