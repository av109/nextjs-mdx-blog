import { site } from "@/site.config";
import { A } from "./(post)/components/a";

export function Footer() {
  return (
    <footer className="p-6 pt-3 pb-6 flex text-xs text-center mt-3 dark:text-gray-400 text-gray-500 font-mono">
      <div className="grow text-left">
        {site.footerText} (
        <A target="_blank" href={site.social.profile}>
          {site.handle}
        </A>
        )
      </div>
      <div>
        <A target="_blank" href={site.social.source}>
          Source
        </A>
      </div>
    </footer>
  );
}
