"use client";

import { useState, useEffect } from "react";
import { getGames } from "@/features/games/gamesService";

export function useGames() {

  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {

    async function fetchGames() {
      try {
        const data = await getGames();
        setGames(data);
      } catch (err) {
        setError("Error cargando juegos");
      } finally {
        setLoading(false);
      }
    }

    fetchGames();

  }, []);

  return { games, loading, error };
}