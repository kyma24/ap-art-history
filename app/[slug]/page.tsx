"use client";

import { useParams } from "next/navigation";
import Stage from "../components/Stage";
import { sets } from "@/constants";
import { useRouter } from "next/navigation";
import Button from "../components/Button";

export default function Page() {
    const router = useRouter();
    const params = useParams();
    
    const currentSet=sets[params.slug as keyof typeof sets];

    return (
        <main className="flex flex-col gap-16 max-sm:gap-8 w-full items-center justify-center px-16 max-sm:px-8">
            <div className="grid grid-cols-3 w-full max-w-3xl h-15 items-center p-8 max-sm:p-4">
                <Button 
                    onClick={() => router.back()}
                    styles="text-left">
                    ← back
                </Button>
                <div className="flex flex-col">
                    <p className="text-center text-sm">currently playing:</p>
                    <p className="text-center text-lg truncate">{currentSet.name}</p>
                </div>
            </div>
            <Stage inds={currentSet.inds} />
        </main>
    );
}