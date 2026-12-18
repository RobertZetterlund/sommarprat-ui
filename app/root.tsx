import type { LinksFunction, MetaFunction } from "react-router";
import { Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";

import tailwind from "./tailwind.css?url";
import globalstyles from "./styles/global.css?url";
import { Header } from "./components/layout/header";
import { Footer } from "./components/layout/footer";

export const links: LinksFunction = () => [
  { rel: "stylesheet", href: tailwind },
  { rel: "stylesheet", href: globalstyles },
];

export const meta: MetaFunction = () => [
  { title: "Sommarprat-ui" },
  {
    name: "description",
    content:
      "A collection of the musical selection of the hosts of Sommar i P1",
  },
  { name: "theme-color", content: "#1b3e6a" },
  { property: "og:image", content: "/meta-image.png" },
  { name: "twitter:image", content: "/meta-image.png" },
];

export default function App() {
  return (
    <html lang="en" className="bg-[#1b3e6a]">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body className="flex h-full min-h-screen w-full flex-col justify-between overscroll-x-none text-stone-800">
        <Header />
        <Outlet />
        <ScrollRestoration />
        <Scripts />
        <Footer />
      </body>
    </html>
  );
}
