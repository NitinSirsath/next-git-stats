"use client";

import clsx from "clsx";
import Image from "next/image";
import { useState } from "react";
import ClientRender from "./components/client-render";
import ServerRender from "./components/server-render";

export const btnClasses =
  "px-4 py-2 bg-white text-gray-500 hover:bg-white/90 hover:text-gray-500";

export const baseBtn = "p-2 rounded-md text-gray-600 transition-colors";

// const OPTIONS = [
//   { label: "Client", value: true },
//   { label: "Server", value: false },
// ];

export default function Home() {
  const [isClient, setIsClient] = useState<boolean>(true);
  return (
    <div className="flex  items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex  w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <Image
          className="dark:invert mb-4"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
        {/* <div className="flex gap-2">
          {OPTIONS.map(({ label, value }) => (
            <button
              key={label}
              className={clsx(
                baseBtn,
                isClient === value ? "bg-white" : "bg-white/60"
              )}
              onClick={() => setIsClient(value)}
            >
              {label}
            </button>
          ))}
        </div> */}

        <div className="mt-12">
          {isClient ? <ClientRender /> : <ServerRender />}
        </div>
      </main>
    </div>
  );
}
