export default function Footer() {
  return (
    <footer className="bg-[oklch(0.15_0.030_50)] py-10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-display text-lg text-white mb-1">Jesse The Handyman</p>
            <p className="text-sm text-[oklch(0.62_0.018_65)]">Merced &amp; Modesto, CA · (209) 672-2701</p>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="https://yelp.com/biz/jesse-the-handyman-modesto"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm text-[oklch(0.62_0.018_65)] hover:text-[oklch(0.64_0.14_55)] transition-colors duration-200 cursor-pointer"
              aria-label="Jesse The Handyman on Yelp"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20.16 12.73l-4.64 1.43a1.4 1.4 0 01-1.76-1.64l1.43-4.64a1.4 1.4 0 012.72.26l1.22 4.59a1.4 1.4 0 01-.97 1.85v-.85zm-9.27 5.6l-1.43-4.64a1.4 1.4 0 011.76-1.64l4.64 1.43a1.4 1.4 0 01.26 2.72l-4.59 1.22a1.4 1.4 0 01-1.85-.97l.21-.12zm-4.35-7.86l4.64-1.43a1.4 1.4 0 011.64 1.76L11.4 15.44a1.4 1.4 0 01-2.72-.26L7.46 10.6a1.4 1.4 0 01.97-1.85l.11.72z"/>
              </svg>
              Yelp
            </a>
            <a
              href="https://www.networx.com/c.jesse-the-handyman"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-[oklch(0.62_0.018_65)] hover:text-[oklch(0.64_0.14_55)] transition-colors duration-200 cursor-pointer"
              aria-label="Jesse The Handyman on Networx"
            >
              Networx
            </a>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-[oklch(0.25_0.025_55)]">
          <p className="text-xs text-[oklch(0.45_0.015_60)]">
            © {new Date().getFullYear()} Jesse The Handyman. Serving Merced and Modesto, CA. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
