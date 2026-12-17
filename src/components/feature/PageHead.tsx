import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { SITE_URL, notFoundMeta, pageMeta } from "@/mocks/pageMeta";

// Keeps the browser title and search tags in step with client-side navigation.
export default function PageHead() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.replace(/\/+$/, "") || "/";
    const meta = pageMeta[path] ?? notFoundMeta;
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", meta.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", SITE_URL + path);
  }, [pathname]);

  return null;
}
