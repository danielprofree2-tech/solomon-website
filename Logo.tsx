import Link from "next/link";

interface LogoProps {
  className?: string;
  showText?: boolean;
  size?: "sm" | "md" | "lg";
}

export default function Logo({ className = "", showText = true, size = "md" }: LogoProps) {
  const sizes = {
    sm: { icon: 32, text: "text-lg" },
    md: { icon: 40, text: "text-xl" },
    lg: { icon: 48, text: "text-2xl" },
  };

  const { icon, text } = sizes[size];

  return (
    <Link href="/" className={`flex items-center gap-3 group ${className}`}>
      <svg
        width={icon}
        height={icon}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="transition-transform duration-300 group-hover:scale-105"
        aria-hidden="true"
      >
        {/* Open book base */}
        <path
          d="M8 14C8 12.8954 8.89543 12 10 12H22V36H10C8.89543 36 8 35.1046 8 34V14Z"
          fill="#2E5443"
        />
        <path
          d="M40 14C40 12.8954 39.1046 12 38 12H26V36H38C39.1046 36 40 35.1046 40 34V14Z"
          fill="#5E9368"
        />
        {/* Book pages / spine highlight */}
        <path
          d="M22 12V36"
          stroke="#FAF9F4"
          strokeWidth="1.5"
        />
        {/* Upward discovery rays / visibility element */}
        <path
          d="M24 8L24 4"
          stroke="#FBDE68"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M18 10L15 6"
          stroke="#FBD457"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M30 10L33 6"
          stroke="#FBD457"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Subtle upward curve suggesting growth */}
        <path
          d="M16 20C18 18 22 17 24 17C26 17 30 18 32 20"
          stroke="#E6DE86"
          strokeWidth="1.2"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
      {showText && (
        <div className="flex flex-col leading-tight">
          <span className={`font-serif font-semibold tracking-wide text-midnight ${text}`}>
            SOLOMON
          </span>
          <span className="text-[10px] uppercase tracking-[0.2em] text-hunter font-medium">
            Book Marketer
          </span>
        </div>
      )}
    </Link>
  );
}
