interface LogoProps {
    className?: string;
    ariaLabel?: string;
    inverted?: boolean;
}

export const Logo = ({ className, ariaLabel = "0prkers", inverted = false }: LogoProps) => {
    const src = inverted ? "/0prekers-logo-light.svg" : "/0prekers-logo-dark.svg";
    
    return (
        <div className={`flex items-center h-7 w-auto overflow-hidden ${className ?? ""}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
                src={src} 
                alt={ariaLabel} 
                className="h-full w-auto object-contain" 
            />
        </div>
    );
};