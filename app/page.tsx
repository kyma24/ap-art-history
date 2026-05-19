"use client";

import { sets } from "@/constants";
import SetCover from "./components/SetCover";

export default function Home() {
  
  return (
    <main className="flex flex-col gap-8 w-full items-center justify-center py-24 px-16 max-sm:py-12 max-sm:px-8">
      <div className="flex flex-col text-center items-center gap-3">
        <div className="w-fit bg-purple-500 px-2 py-1 rounded-full">
          <p className="font-medium">AP Art History</p>
        </div>
        <div>
          <h1 className="text-2xl font-display">ID Randomizer</h1>
          <p>click a set to start!</p>
        </div>
      </div>
      <div className="flex flex-col w-full items-center gap-5">
        {Object.entries(sets).map(([slug,info]) => (
          <SetCover
            key={slug}
            slug={slug}
            name={info.name}
            cover={info.cover}
          />
        ))}
      </div>
    </main>
  );
}
