import Image from "next/image";

const LOGO_SRC = "/assets/logo/stellar-match-logo.svg";
const LOGO_ASPECT = 320 / 64; // width/height

export type LogoProps = {
  className?: string;
  alt?: string;
  priority?: boolean;
};

export default function Logo({
  className = "",
  alt = "Stellar Match",
  priority = false,
}: LogoProps) {
  return (
    <span
      className={`inline-block relative ${className}`.trim()}
      style={{ aspectRatio: LOGO_ASPECT }}
    >
      <Image
        src={LOGO_SRC}
        alt={alt}
        fill
        priority={priority}
        className="object-contain object-center"
        sizes="(min-width: 768px) 200px, 160px"
      />
    </span>
  );
}
