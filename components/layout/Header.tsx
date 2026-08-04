// components/layout/Header.tsx

import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface HeaderProps {
  className?: string;
}

export function Header({ className }: HeaderProps) {
  return (
    <header
      className={cn(
        "flex w-full items-start justify-between px-6 pt-6 md:px-10 md:pt-8",
        className,
      )}
    >
      <div className="w-full flex items-center">
   
        <div className="flex gap-6 w-full">
          <Link href="/" aria-label="Home">
            <Image
              src="/mjs-white.webp"
              width={140}
              height={56}
              alt="Vision Works"
              className="h-10 w-auto md:h-14"
              priority
            />
          </Link>
          <Link href="/" aria-label="Home">
            <Image
              src="/in-lite.webp"
              width={140}
              height={56}
              alt="Inabuyer"
              className="h-10 w-auto md:h-14"
              priority
            />
          </Link>
        </div>
      </div>
    </header>
  );
}
