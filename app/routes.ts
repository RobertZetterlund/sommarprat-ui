import {
  type RouteConfig,
  index,
  layout,
  route,
} from "@react-router/dev/routes";

export default [
  index("routes/index.tsx"),
  layout("routes/$.tsx", [
    route("playlists", "routes/$/playlists/index.tsx"),
    route("playlists/:year", "routes/$/playlists/$year/index.tsx"),
    route(
      "playlists/:year/:playlistId",
      "routes/$/playlists/$year/$playlistId.tsx"
    ),
    route("statistics", "routes/$/statistics/index.tsx"),
    route("graphs", "routes/$/graphs/index.tsx"),
  ]),
] satisfies RouteConfig;
