# Sommarprat-UI

<a href="https://api.sr.se/api/documentation/v2/index.html"><img src="https://img.shields.io/badge/Api-SR-white" /></a>
<a href="https://developer.spotify.com/documentation/web-api/"> <img src="https://img.shields.io/badge/Api-Spotify-%231DB954" /></a>
<a href="https://vercel.com/"><img src="https://img.shields.io/badge/Hosting-Vercel-black" /></a>
<a href="https://reactrouter.com/"><img src="https://img.shields.io/badge/Built%20with-React%20Router-white" /></a>

## Run locally

Use Node.js 22:

```sh
npm ci
npm run dev
```

For a local production build, run `npm run build` followed by `npm start`.
Run `npm run typecheck`, `npm run lint`, and `npm test` to validate changes.

## Deploy using the Vercel dashboard

1. Commit and push this migration to your GitHub repository.
2. Open [Vercel New Project](https://vercel.com/new), connect GitHub, and import `RobertZetterlund/sommarprat-ui`.
3. Keep the root directory at the repository root. The framework preset is **React Router**, the build command is **npm run build**, and Node.js is **22.x**. Leave the output directory at its framework default. These settings are also declared in the repository.
4. Leave environment variables empty and click **Deploy**. No database, persistent disk, seed command, Spotify API credentials, or Sveriges Radio API credentials are required.
5. After deployment, check `/`, `/playlists`, `/playlists/2022`, `/statistics`, and `/graphs`. Open a host to check the Spotify embed. A missing year or playlist should return HTTP 404.

Vercel deploys future commits to your production branch automatically, and can create preview deployments for pull requests. Add a custom domain under the project's **Settings → Domains** if needed. Keep the Fly.io deployment until you have verified the Vercel URL and moved any custom domain; the migration does not delete remote Fly.io resources.

## Data and architecture

The app serves the checked-in JSON archive directly. It has no writes, accounts, or other persistent state, so neither Prisma nor Supabase is needed. Pages are server-rendered with React Router 7 (the upgrade path from the original Remix app) and Vercel's official preset. JSON imports are bundled into the server build; requests do not read a local database or call the source APIs. Existing episode images and Spotify embeds load from their external providers. Replacement portraits are served from `public/hosts/` on the app’s own domain.

- `public/data/YYYY.json` contains that year's episodes. The available archive currently covers 2005–2022. Each episode gets its `yearAired` from the filename.
- The 2023–2026 archive and generated year covers are saved in the sibling `sommarprat` repository. Publishing those years is a separate data update after Spotify playlist creation succeeds; it does not block this deployment.
- `public/data/stats/*.json` contains the precomputed rankings and chart values. The data module preserves the transformations previously performed by the Prisma seed script.
- `app/utils/data.server.ts` loads and sorts the data on the server. It is excluded from browser bundles; each page receives the data returned by its loader.
- To add a year, add a matching `YYYY.json` file with the same episode format and `public/thumbnails/YYYY.jpg`. Update the statistics JSON from the upstream data pipeline as appropriate, then commit and push. The new year is discovered automatically during the build.
- To edit data entirely in the browser, edit the JSON in GitHub and commit it. Vercel rebuilds from that commit. There is no live data editor or automatic refresh from the source APIs.

Supabase would become useful if the app later needs user accounts, saved preferences, or data editing without a deployment.

---

![Sommarprat-ui](/public/meta-image.png)

Using [Sveriges Radio API](https://api.sr.se/api/documentation/v2/index.html) and [Spotify Web API](https://developer.spotify.com/documentation/web-api/reference/#/) this repo visualises spotify playlists from the hosts of Sommar i P1.

# What is sommarprat / Sommar i P1?

> Sommar i P1 is one of the biggest radio shows in Sweden and a staple in Swedish culture. Everyone knows the well-known signature and the show itself. It is on air every year during the summer, and has been ever since its start in 1959.
>
> The show is made up by interesting Swedish-speaking persons who get free hands to create their own hour and a half-long show. They get to choose their own music and what they want to talk about.
>
> Being a host on Sommar i P1 has been compared to receiving a knighthood in Sweden.

[Source from SR](https://sverigesradio.se/artikel/in-english-what-is-sommar-i-p1)

# Why

I wrote some scripts in another [repo](https://github.com/RobertZetterlund/sommarprat) where I created spotify playlists for all sommarprats since 2005. And this repository is where the results are displayed. The data is to be visualized in the landing page. Various interesting datapoints might include.

- How much does recency of release date affect the selection of ones playlist.
- Is the age of when you heard the song (i.e. it was released) important?
- Who has the most obscure music in "Sommar i P1"?
- Who has the saddest music in "Sommar i P1"?
- Which is the most played song by hosts in "Sommar i P1"?
