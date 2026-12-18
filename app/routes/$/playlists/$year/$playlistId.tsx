import type { Episode } from "~/utils/models";
import type { LoaderFunction, MetaFunction } from "react-router";
import type { BreadcrumbHandle } from "../../../../components/Breadcrumbs";
import {
  isRouteErrorResponse,
  useRouteError,
  useLoaderData,
  useParams,
} from "react-router";
import { ErrorBox } from "../../../../components/error";
import { getEpisode } from "~/utils/data.server";

type LoaderData = {
  episode: Episode;
};

export const meta: MetaFunction<() => LoaderData> = (d) => [
  {
    title: d?.data?.episode?.title ?? "Sommarprat-ui",
  },
];

export const handle: BreadcrumbHandle<LoaderData> = {
  breadcrumb: (handle, data) => {
    return data?.episode?.title ?? handle?.params?.playlistId ?? "not found";
  },
};

export const loader: LoaderFunction = async ({ params }) => {
  const year =
    params.year && /^\d{4}$/.test(params.year) ? Number(params.year) : NaN;
  const playlistId = params.playlistId;

  if (isNaN(year)) {
    throw new Response("Year not found.", {
      status: 404,
    });
  }

  if (!playlistId || playlistId.length < 5) {
    throw new Response("Episode not found.", {
      status: 404,
    });
  }

  const episode = getEpisode(year, playlistId);

  if (!episode) {
    throw new Response("Episode not found.", {
      status: 404,
    });
  }

  return Response.json({ episode });
};

export default function Playlists() {
  const { episode } = useLoaderData<LoaderData>();

  return (
    <div className="flex w-full flex-col items-center justify-center gap-4">
      <img
        className="rounded-lg border"
        src={episode.imageurl}
        height={400}
        width={400}
        alt={episode.title}
      />

      <div className="flex flex-col text-center">
        <a
          href={episode.episodeUrl}
          className="text-3xl text-slate-100 hover:underline"
        >
          {episode.title}
        </a>
        <span className="text-slate-200">{episode.date}</span>
      </div>
      <iframe
        title={episode.title}
        className="rounded"
        src={`https://open.spotify.com/embed/playlist/${episode.playlistId}?utm_source=generator`}
        width="100%"
        height="540"
        frameBorder="0"
        allowFullScreen={false}
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
      />
    </div>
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
          text={`You're looking for something that does not exist, could not find episode with id: "${params.playlistId}" `}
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
