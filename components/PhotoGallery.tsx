import Image from "next/image";

const photos = [
  { url: "https://s3-media0.fl.yelpcdn.com/bphoto/2knekcuI_nrra2J92wrXPA/l.jpg", alt: "Jesse's handyman work — plumbing installation" },
  { url: "https://s3-media0.fl.yelpcdn.com/bphoto/laT6h0x91i9l_k33H4UIRw/l.jpg", alt: "Jesse's handyman work — ceiling fan installation" },
  { url: "https://s3-media0.fl.yelpcdn.com/bphoto/ShxQMnWHALOXXlG1oc8jaQ/l.jpg", alt: "Jesse's handyman work — water heater installation" },
  { url: "https://s3-media0.fl.yelpcdn.com/bphoto/8_gz4svFfxkZTlijXNOOCA/l.jpg", alt: "Jesse's handyman work — fencing project" },
  { url: "https://s3-media0.fl.yelpcdn.com/bphoto/NT8jrL-hR_703eTFYfhsQA/l.jpg", alt: "Jesse's handyman work — gutter installation" },
  { url: "https://s3-media0.fl.yelpcdn.com/bphoto/UXB-i4p9XSPWYh-bvr-PVg/l.jpg", alt: "Jesse's handyman work — appliance installation" },
  { url: "https://s3-media0.fl.yelpcdn.com/bphoto/gNwqS5Rxfk_XL44Ak4Nb_w/l.jpg", alt: "Jesse's handyman work — electrical work" },
  { url: "https://s3-media0.fl.yelpcdn.com/bphoto/Au-a5kf7aqvYIwz-h8Zzsw/l.jpg", alt: "Jesse's handyman work — drain cleaning" },
];

export default function PhotoGallery() {
  return (
    <section id="photos" className="py-24 bg-[oklch(0.15_0.030_50)]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-12">
          <span className="text-xs font-semibold uppercase tracking-widest text-[oklch(0.64_0.14_55)] mb-3 block">
            Real Work. Real Results.
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-white mb-4">
            79 Work Photos on Yelp
          </h2>
          <p className="text-lg text-[oklch(0.70_0.018_65)] max-w-xl">
            Every photo is a real job Jesse completed. No stock images.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {photos.map((photo, i) => (
            <div
              key={i}
              className={`relative overflow-hidden rounded-xl ${i === 0 ? "md:col-span-2 md:row-span-2 aspect-square" : "aspect-square"}`}
            >
              <Image
                src={photo.url}
                alt={photo.alt}
                fill
                className="object-cover transition-transform duration-500 hover:scale-105"
                sizes="(max-width: 768px) 50vw, (max-width: 1024px) 25vw, 280px"
                loading="lazy"
              />
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <a
            href="https://yelp.com/biz/jesse-the-handyman-modesto"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[oklch(0.70_0.018_65)] hover:text-[oklch(0.64_0.14_55)] transition-colors duration-200 text-sm font-medium cursor-pointer"
          >
            See all 79 photos on Yelp
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <line x1="7" y1="17" x2="17" y2="7"/>
              <polyline points="7 7 17 7 17 17"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
