import type { ReactNode } from "react";

import { skills } from "@/lib/content";

const SKILLS = skills;

export function Skills(): ReactNode {
  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-foreground text-[15px] font-semibold tracking-tight">
        Qué hago
      </h2>
      <div className="border-foreground/5 bg-foreground/2 dark:bg-foreground/5 rounded-4xl border p-2 sm:p-4">
        <ul className="flex flex-wrap gap-3">
          {SKILLS.map((skill) => (
            <li
              key={skill}
              className="border-foreground/8 bg-background text-foreground/85 max-w-full rounded-full border px-4 py-2 text-[14px] tracking-tight sm:text-[15px]"
            >
              {skill}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
