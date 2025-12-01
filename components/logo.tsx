import { cn } from "@/lib/utils";

export const Logo = ({ className, uniColor }: { className?: string; uniColor?: boolean }) => {
    return (
        <img
            src="/logo.png" // path to your image in the public folder
            alt="Logo"
            className={cn('h-12 w-auto', className)} // keep styling from your original className
        />
    )
}
