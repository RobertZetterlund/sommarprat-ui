export type Episode = {
  dob: string | null;
  title: string;
  date: string;
  playlistId: string;
  imageurl: string;
  episodeUrl: string;
  yearAired: number;
  popularity: number | null;
};

export type Artist = { id: string; count: number; name: string };
export type Album = Artist & {
  artistName: string;
  artistId: string;
  img: string;
};
export type Track = Artist & {
  albumId: string;
  albumName: string;
  albumImg: string;
  artistId: string;
  artistName: string;
};
export type Recency = { year: number; count: number };
export type Age = { age: number; count: number };
export type Popularity = { id: string; count: number };
