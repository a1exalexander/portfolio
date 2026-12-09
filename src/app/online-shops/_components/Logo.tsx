import Image from "next/image";

interface LogoProps {
  name: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
}

// Static brand marks from /public/online-shops. SVGs skip the optimizer.
export const Logo = ({ name, alt, width, height, className }: LogoProps) => (
  <Image
    src={`/online-shops/${name}`}
    alt={alt}
    width={width}
    height={height}
    className={className}
    style={{ width, height, objectFit: "contain" }}
    unoptimized
  />
);
