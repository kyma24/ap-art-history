import Image from "next/image"
import Link from "next/link"

export default function SetCover({slug, name, cover}: {
    slug: string,
    name: string,
    cover: string
}) {
    return (
        <Link
            key={slug}
            href={`/${slug}`}
            className="relative flex w-full max-w-3xl h-30 items-end p-5 max-sm:p-2">
                <Image
                    src={cover}
                    alt={`${name} cover picture`}
                    loading="eager"
                    sizes="calc(100vw - 32px)"
                    fill className="object-cover rounded-xl" />
                <div className="bg-[#0a0a0a] z-10 px-2 py-1 rounded-full max-sm:text-sm">
                    <p className="font-display">{name}</p>
                </div>
        </Link>
    );
}