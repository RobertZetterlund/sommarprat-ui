import { describe, expect, it } from "vitest";
import { readdirSync, readFileSync } from "node:fs";
import {
  episodes,
  albums,
  artists,
  tracks,
  ages,
  recency,
  popularity,
  yearsAired,
  getEpisodesForYear,
  getEpisode,
} from "./data.server";

const dataDirectory = new URL("../../public/data/", import.meta.url);
const readData = (file: string) =>
  JSON.parse(readFileSync(new URL(file, dataDirectory), "utf8"));

describe("bundled JSON data replaces the seeded database", () => {
  it("includes every episode and derives years from the source filenames", () => {
    const files = readdirSync(dataDirectory).filter((file) =>
      /^\d{4}\.json$/.test(file)
    );
    expect(yearsAired).toEqual(
      files.map((file) => Number(file.slice(0, 4))).sort((a, b) => b - a)
    );
    expect(episodes).toHaveLength(
      files.reduce((count, file) => count + readData(file).length, 0)
    );
    for (const file of files) {
      const year = Number(file.slice(0, 4));
      const source = readData(file);
      expect(getEpisodesForYear(year)).toEqual(
        source
          .map((episode: object) => ({ ...episode, yearAired: year }))
          .sort((a: { date: string }, b: { date: string }) =>
            a.date.localeCompare(b.date)
          )
      );
    }
  });

  it("keeps existing shortened playlist links and scopes lookups to their year", () => {
    for (const episode of episodes) {
      expect(
        getEpisode(episode.yearAired, episode.playlistId.slice(0, 6))
      ).toEqual(episode);
      expect(getEpisode(episode.yearAired, episode.playlistId)).toEqual(
        episode
      );
    }
    expect(getEpisode(1900, episodes[0].playlistId)).toBeUndefined();
    expect(getEpisode(2022, "missing-playlist")).toBeUndefined();
    expect(getEpisodesForYear(1900)).toEqual([]);
  });

  it("preserves ranking counts, flattened track details, and valid chart values", () => {
    for (const rows of [tracks, albums, artists, ages, recency, popularity]) {
      expect(rows.length).toBeGreaterThan(0);
      expect(
        rows.every(
          (row, index) =>
            Number.isFinite(row.count) &&
            (index === 0 || rows[index - 1].count >= row.count)
        )
      ).toBe(true);
    }
    const sourceTracks = Object.values(readData("stats/tracks.json")) as any[];
    for (const source of sourceTracks) {
      expect(tracks.find((track) => track.id === source.track.id)).toEqual({
        ...source.track,
        count: source.count,
        albumId: source.album.id,
        albumName: source.album.name,
        albumImg: source.album.img,
        artistId: source.artists[0].id,
        artistName: source.artists[0].name,
      });
    }
    expect(ages.every(({ age }) => Number.isFinite(age))).toBe(true);
    expect(recency.every(({ year }) => Number.isFinite(year))).toBe(true);
    expect(new Set(episodes.map(({ playlistId }) => playlistId)).size).toBe(
      episodes.length
    );
  });
});
