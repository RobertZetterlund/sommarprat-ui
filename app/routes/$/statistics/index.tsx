import type { Album, Artist, Track } from "~/utils/models";
import { useLoaderData } from "react-router";
import type { LoaderFunction, MetaFunction } from "react-router";
import { Link } from "react-router";
import { TopAlbums } from "../../../components/TopAlbums";
import { TopArtists } from "../../../components/TopArtists";
import { TopTracks } from "../../../components/TopTracks";
import { tracks, albums, artists } from "~/utils/data.server";

type LoaderData = {
  topTracks: Track[];
  topAlbums: Album[];
  topArtists: Artist[];
};

export const meta: MetaFunction = () => [
  {
    title: "Statistics",
  },
];

export const loader: LoaderFunction = async () => {
  const topTracks = tracks.slice(0, 50);
  const topAlbums = albums.slice(0, 50);
  const topArtists = artists.slice(0, 50);

  return Response.json({ topTracks, topAlbums, topArtists });
};

export default function Statistics() {
  const { topAlbums, topArtists, topTracks } = useLoaderData<LoaderData>();

  return (
    <div className="flex w-full flex-col gap-4 text-slate-100">
      <div>
        <h1 className="text-4xl">Statistics</h1>
      </div>

      <h2 className="mb-3 text-3xl">
        <span
          id="tracks"
          className="pointer-events-none invisible -mt-12 pt-12"
        />
        Most played songs.
      </h2>
      <TopTracks tracks={topTracks} />
      <h2 className="mb-3 text-3xl">
        <span
          id="artists"
          className="pointer-events-none invisible -mt-12 pt-12"
        />
        Most played artists.
      </h2>
      <TopArtists artists={topArtists} />
      <h2 className="mb-3 text-3xl">
        <span
          id="albums"
          className="pointer-events-none invisible -mt-12 pt-12"
        />
        Most played albums.
      </h2>
      <TopAlbums albums={topAlbums} />
      <span className="my-12 hidden sm:block">
        If you wish to see more data in vertical bar charts, you can navigate to{" "}
        <Link to="/graphs" className="underline">
          /graphs
        </Link>{" "}
        .
      </span>
    </div>
  );
}
