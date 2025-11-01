import { useState } from "react";
import axios from "axios";

export function useWeather() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

  const API_Weather= "1833c163ab8c7b7caea72facc0295593";

    const getWeather = async (city) => {
        try {
            setLoading(true);
            setError(null);

            const res = await axios.get("https://api.openweathermap.org/data/2.5/weather", {
                params: {
                    q: city,
                    appid: API_Weather,
                    units: "metric",
                },
            });

            setData(res.data); // ✅ correct way to update React state
        } catch (err) {
            // ✅ better error handling
            setError(err.response?.data?.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    };
    console.log("API_KEY:", API_Weather);

    return { data, loading, error, getWeather };
}

