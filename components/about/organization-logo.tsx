import { Fingerprint } from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";

import type { OrganizationMark } from "@/lib/content";

const ASSETS = {
  averyn: "/brand/organizations/averyn.webp",
  sicap: "/brand/organizations/sicap.webp",
  upc: "/brand/organizations/upc.webp",
  oracle: "/brand/organizations/oracle.webp",
  daniel: "/brand/dt-white.svg",
} as const;

export function OrganizationLogo({
  mark,
}: {
  mark: OrganizationMark;
}): ReactNode {
  return (
    <span
      aria-hidden="true"
      className={`ring-foreground/8 inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] ring-1 dark:ring-white/10 ${
        mark === "daniel"
          ? "bg-[#0a0a0a] text-white"
          : mark === "abis"
            ? "bg-[#0d1117] text-white"
            : "bg-white"
      }`}
    >
      {mark === "abis" ? (
        <Fingerprint className="h-8 w-8" strokeWidth={1.6} />
      ) : (
        <Image
          src={ASSETS[mark]}
          alt=""
          width={mark === "daniel" ? 40 : 34}
          height={mark === "daniel" ? 40 : 34}
          className={
            mark === "daniel"
              ? "h-10 w-10 object-contain"
              : "h-[34px] w-[34px] object-contain"
          }
          sizes="40px"
          draggable={false}
        />
      )}
    </span>
  );
}
