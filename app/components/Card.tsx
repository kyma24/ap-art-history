"use client";
import { CldImage } from 'next-cloudinary';
import { works } from '@/constants';
import Button from './Button';
import { useEffect, useState } from 'react';

export default function Card({id, isShown, onShow}: {
    id: number, 
    isShown: boolean,
    onShow: () => void
}) {
    const [currentImg, setCurrentImg] = useState(0);

    useEffect(() => {
        setCurrentImg(Math.floor(Math.random()*works[id].images.length)+0);
    }, []);

    return (
        <div className="flex w-full flex-col gap-4 items-center justify-center">
            <div className="relative w-full max-w-xl aspect-video">
                <CldImage
                    src={works[id].images[currentImg]}
                    alt="image"
                    loading="eager"
                    fetchPriority="high"
                    fill
                    className="object-contain"
                />
            </div>
            <div className="relative flex flex-col h-fit items-start justify-center">
                <div className={isShown ? "blur-none select-auto" : "blur-md select-none"}>
                    <p><b>Title:</b> {works[id].title}</p>
                    <p><b>Artist:</b> {works[id].artist}</p>
                    <p><b>Location:</b> {works[id].location}</p>
                    <p><b>Period:</b> {works[id].period}</p>
                    <p><b>Medium:</b> {works[id].medium}</p>
                    <p><b>Function:</b> {works[id].function}</p>
                </div>
                <Button 
                    onClick={onShow}
                    styles={`${(isShown ? "hidden" : "absolute")} top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2`}>
                    show ids
                </Button>
            </div>
        </div>
    )
}