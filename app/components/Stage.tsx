"use client";

import { useEffect, useState } from "react";
import Card from "./Card";
import Button from "./Button";

export default function Stage({inds}: {inds: number[]}) {
    const [currentId, setCurrentId] = useState(0);
    const [isShown, setIsShown] = useState(false);

    const numWorks = inds[1]-inds[0]+1;

    useEffect(() => {
        setCurrentId(Math.floor(Math.random()*numWorks)+inds[0]);
    }, []);

    const onShow = () => {
        setIsShown(true);
    }

    const onNextClick = () => {
        setCurrentId(Math.floor(Math.random()*numWorks)+inds[0]);
        setIsShown(false);
    }

    return (
        <div className="flex w-full min-w-lg max-w-3xl flex-col gap-8 max-sm:gap-6 items-center justify-center">
            <div className="flex w-full flex-col gap-2 max-sm:gap-1 items-center justify-center text-center">
                <p className="text-2xl font-display">Identify the work  <br className="sm:hidden" /> shown in this image.</p>
                <p>{"title + artist + location + period + medium + function"}</p> 
            </div>
            <Card id={currentId} isShown={isShown} onShow={onShow} />
            <div className="flex w-full max-w-fit flex-row justify-center text-md">
                <Button onClick={onNextClick}>
                    next work
                </Button>
            </div>
        </div>
    );
}