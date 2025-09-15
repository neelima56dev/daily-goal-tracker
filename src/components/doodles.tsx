import { cn } from "@/lib/utils";
import type { SVGProps } from "react";

export function FlowerDoodle(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            {...props}
        >
            <path d="M12 4c-4.418 0-8 3.582-8 8s3.582 8 8 8 8-3.582 8-8-3.582-8-8-8z" />
            <path d="M12 4c0-2.21-1.79-4-4-4s-4 1.79-4 4" transform="rotate(45 12 12)" />
            <path d="M12 4c0-2.21 1.79-4 4-4s4 1.79 4 4" transform="rotate(-45 12 12)" />
            <path d="M20 12c2.21 0 4-1.79 4-4s-1.79-4-4-4" transform="rotate(135 12 12)" />
            <path d="M20 12c2.21 0 4 1.79 4 4s-1.79 4-4 4" transform="rotate(-135 12 12)" />
        </svg>
    )
}


export function SparkleDoodle(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            {...props}
        >
            <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
            <path d="M5 2L6 5L9 6L6 7L5 10L4 7L1 6L4 5L5 2Z" />
            <path d="M19 13L18 16L15 17L18 18L19 21L20 18L23 17L20 16L19 13Z" />
        </svg>
    )
}
