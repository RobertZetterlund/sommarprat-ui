import type { Episode } from "~/utils/models";
import type { LoaderFunction, MetaFunction } from "react-router";
import {
  isRouteErrorResponse,
  useRouteError,
  useLoaderData,
  useParams,
} from "react-router";
import { getEpisodesForYear } from "~/utils/data.server";
import { ErrorBox } from "../../../../components/error";
import { EpisodeSquares } from "../../../../components/EpisodeSquares";

export const meta: MetaFunction<() => { year: number }> = (d) => [
  {
    title: d.data?.year ? `Hosts ${d.data.year}` : "Sommarprat-ui",
  },
];

type LoaderData = {
  episodes: Episode[];
  year: number;
};

export const loader: LoaderFunction = async ({ params }) => {
  const year =
    params.year && /^\d{4}$/.test(params.year) ? Number(params.year) : NaN;

  if (isNaN(year) || year < 2005) {
    throw new Response("Year not found.", {
      status: 404,
    });
  }

  const episodes = getEpisodesForYear(year);

  if (episodes.length === 0) {
    throw new Response("Year not found.", {
      status: 404,
    });
  }

  return Response.json({ episodes, year });
};

export default function Playlists() {
  const { episodes, year } = useLoaderData<LoaderData>();

  return (
    <>
      <h1 className="text-4xl text-slate-100">Hosts {year}</h1>
      <EpisodeSquares episodes={episodes} />
    </>
  );
}

export function ErrorBoundary() {
  const params = useParams();
  const caught = useRouteError();
  if (!isRouteErrorResponse(caught)) {
    return <ErrorBox text="There was an error loading this page. Sorry." />;
  }
  switch (caught.status) {
    case 400: {
      return <ErrorBox text={"What you're trying to do is not allowed."} />;
    }
    case 404: {
      return (
        <ErrorBox
          text={`Unable to find year "${params.year}". SR started tracking the music in their API in the year 2005`}
          code={404}
        />
      );
    }
    default: {
      return (
        <ErrorBox
          text={caught.statusText || "Unable to load this page."}
          code={caught.status}
        />
      );
    }
  }
}
