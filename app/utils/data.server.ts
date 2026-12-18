import type {
  Age,
  Album,
  Artist,
  Episode,
  Popularity,
  Recency,
  Track,
} from "./models";
import rawTracks from "../../public/data/stats/tracks.json";
import rawAlbums from "../../public/data/stats/albums.json";
import rawArtists from "../../public/data/stats/artists.json";
import rawRecency from "../../public/data/stats/recency.json";
import rawAges from "../../public/data/stats/ages.json";
import rawPopularity from "../../public/data/stats/popularity.json";

// Vite includes every year in the server bundle, so functions need no filesystem
// access and adding a YYYY.json file automatically makes that year available.
const yearFiles = import.meta.glob<Omit<Episode, "yearAired">[]>(
  "../../public/data/[0-9][0-9][0-9][0-9].json",
  { eager: true, import: "default" }
);

export const episodes: Episode[] = Object.entries(yearFiles)
  .sort(([a], [b]) => a.localeCompare(b))
  .flatMap(([path, entries]) => {
    const yearAired = Number(path.match(/(\d{4})\.json$/)![1]);
    return entries.map((episode) => ({
      ...episode,
      dob: episode.dob ?? null,
      yearAired,
    }));
  });

const byCount = <T extends { count: number }>(a: T, b: T) => b.count - a.count;

export const tracks: Track[] = Object.values(rawTracks)
  .map((entry) => ({
    id: entry.track.id,
    name: entry.track.name,
    count: entry.count,
    albumId: entry.album.id,
    albumName: entry.album.name,
    albumImg: entry.album.img,
    artistId: entry.artists[0].id,
    artistName: entry.artists[0].name,
  }))
  .sort(byCount);

export const albums: Album[] = Object.values(rawAlbums)
  .map((entry) => ({
    id: entry.album.id,
    name: entry.album.name,
    img: entry.album.img,
    count: entry.count,
    artistId: entry.artist.id,
    artistName: entry.artist.name,
  }))
  .sort(byCount);

export const artists: Artist[] = Object.values(rawArtists).sort(byCount);
export const recency: Recency[] = Object.entries(rawRecency)
  .map(([year, count]) => ({ year: Number(year), count }))
  .sort(byCount);
export const ages: Age[] = Object.entries(rawAges)
  .filter(([age]) => Number.isFinite(Number(age)))
  .map(([age, count]) => ({ age: Number(age), count }))
  .sort(byCount);
export const popularity: Popularity[] = Object.entries(rawPopularity)
  .map(([id, count]) => ({ id, count }))
  .sort(byCount);

export const yearsAired = [
  ...new Set(episodes.map((episode) => episode.yearAired)),
].sort((a, b) => b - a);

export function getEpisodesForYear(year: number) {
  return episodes
    .filter((episode) => episode.yearAired === year)
    .sort((a, b) => a.date.localeCompare(b.date));
}

export function getEpisode(year: number, playlistId: string) {
  return episodes.find(
    (episode) =>
      episode.yearAired === year &&
      (episode.playlistId === playlistId ||
        episode.playlistId.startsWith(playlistId))
  );
}
