import Image from "next/image";
import { Link } from "@/i18n/navigation";

export type ProfileCardProps = {
  id: number | string;
  variant?: "compact" | "regular";
  href?: string;
  name?: string;
  subtitle?: string;
  tags?: string[];
  isNew?: boolean;
  badgeNewLabel?: string;
  imageSrc?: string;
  imageAlt?: string;
  className?: string;
};

export default function ProfileCard({
  id,
  variant = "regular",
  href,
  name,
  subtitle,
  tags = [],
  isNew,
  badgeNewLabel = "New",
  imageSrc,
  imageAlt,
  className = "",
}: ProfileCardProps) {
  const aspectClass = variant === "compact" ? "aspect-[7/10]" : "aspect-[3/4]";
  const isCompact = variant === "compact";

  const imageSizes =
    variant === "compact"
      ? "120px"
      : "(max-width: 640px) 45vw, (max-width: 768px) 30vw, (max-width: 1024px) 22vw, 240px";

  const cardContent = (
    <>
      <div
        className={`relative w-full ${aspectClass} overflow-hidden bg-gray2`}
      >
        {/* Image or placeholder */}
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={imageAlt ?? name ?? `Profile ${id}`}
            fill
            sizes={imageSizes}
            className="object-cover"
          />
        ) : (
          <div
            className="absolute inset-0 bg-gradient-to-br from-gray2 to-gray3"
            aria-hidden
          />
        )}

        {/* Regular badge: top-right */}
        {isNew && !isCompact && (
          <span className="absolute top-2 right-2 z-10 px-2.5 py-1 rounded-full bg-primary font-outfit font-semibold text-black text-xs shadow-sm border border-black/5">
            {badgeNewLabel}
          </span>
        )}

        {/* Bottom gradient overlay (purely decorative) */}
        <div
          className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 to-transparent pointer-events-none"
          aria-hidden
        />

        {/* Text content */}
        <div className="absolute inset-x-0 bottom-0 p-3 flex flex-col justify-end gap-0.5">
          <div className="flex items-center gap-2 min-w-0">
            {name != null && (
              <span className="font-outfit font-semibold text-white text-sm truncate">
                {name}
              </span>
            )}
            {isNew && isCompact && (
              <span className="shrink-0 px-2.5 py-1 rounded-full bg-primary font-outfit font-semibold text-black text-[11px] leading-none shadow-sm border border-black/5">
                {badgeNewLabel}
              </span>
            )}
          </div>

          {subtitle != null && (
            <span className="font-outfit font-normal text-gray1 text-xs truncate">
              {subtitle}
            </span>
          )}

          {tags.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-1.5">
              {tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="inline-block px-1.5 py-0.5 rounded bg-white/20 font-outfit font-normal text-white text-xs"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );

  const cardClasses = [
    "block w-full rounded-2xl border border-gray2 bg-gray3 overflow-hidden",
    "transition-all duration-200",
    "md:hover:shadow-md md:hover:-translate-y-0.5",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
    "cursor-pointer",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const ariaLabel =
    name != null
      ? `${name}${subtitle ? `, ${subtitle}` : ""}`
      : `Profile ${id}`;

  if (href != null) {
    return (
      <Link href={href} className={cardClasses} aria-label={ariaLabel}>
        {cardContent}
      </Link>
    );
  }

  return (
    <article className={cardClasses} aria-label={ariaLabel}>
      {cardContent}
    </article>
  );
}
