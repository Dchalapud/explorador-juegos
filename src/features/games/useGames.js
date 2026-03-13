"use client";

import { useState, useEffect } from "react";
import { getGames } from "./gamesService";

export function useGames() {

  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {

    const fetchGames = async () => {
      try {
        const data = await getGames();
        setGames(data);
      } catch (err) {
        setError("Error al cargar los juegos");
      } finally {
        setLoading(false);
      }
    };

    fetchGames();

  }, []);

  return { games, loading, error };
}