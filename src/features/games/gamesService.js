import { httpClient } from "@/services/httpClient";

export const getGames = () => {
  return httpClient("/games");
};

export const getGameById = (id) => {
  return httpClient(`/game?id=${id}`);
};