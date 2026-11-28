import Image from "next/image";
import { cn } from "@/lib/utils";

/** Memaksa ukuran placeholder editorial memenuhi penuh ruang kontainer */
export const PAPER_SIGN_EDITORIAL_SIZE_CLASS = "w-full h-full min-h-[350px] md:min-h-[500px]";

export function PaperSignEditorialPlaceholder() {
    return (
        <div className="flex h-full w-full items-center justify-center relative overflow-hidden">
            <PaperSign className={PAPER_SIGN_EDITORIAL_SIZE_CLASS} />
        </div>
    );
}

type PaperSignProps = {
    size?: number;
    className?: string;
};

export function PaperSign({ size, className }: PaperSignProps) {
    return (
        <div 
            className={cn("relative w-full h-full flex items-center justify-center overflow-hidden", className)}
            {...(size !== undefined ? { style: { width: size, height: (size * 512) / 917 } } : {})}
        >
            <Image
                src="/0prekers-landscape-917x512.png" 
                alt="0prekers Landscape Logo"
                fill
                priority
                className="object-cover w-full h-full"
            />
        </div>
    );
}