function Svg({
  children,
  className = "",
  size = 24,
  fill = "none",
  strokeWidth = 1.8,
}) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={fill}
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export function SearchIcon({ className = "", size = 18 }) {
  return (
    <Svg className={className} size={size} strokeWidth={2}>
      <circle cx="11" cy="11" r="7" />
      <line x1="16.5" y1="16.5" x2="21" y2="21" />
    </Svg>
  );
}

export function FilterIcon({ className = "", size = 20 }) {
  return (
    <Svg className={className} size={size} strokeWidth={2}>
      <line x1="4" y1="6" x2="20" y2="6" />
      <line x1="7" y1="12" x2="17" y2="12" />
      <line x1="10" y1="18" x2="14" y2="18" />
    </Svg>
  );
}

export function CloseIcon({ className = "", size = 18 }) {
  return (
    <Svg className={className} size={size} strokeWidth={2}>
      <line x1="6" y1="6" x2="18" y2="18" />
      <line x1="18" y1="6" x2="6" y2="18" />
    </Svg>
  );
}

export function NewChatIcon({ className = "", size = 24 }) {
  return (
    <Svg className={className} size={size}>
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      <line x1="12" y1="8" x2="12" y2="16" />
      <line x1="8" y1="12" x2="16" y2="12" />
    </Svg>
  );
}

export function MenuIcon({ className = "", size = 24 }) {
  return (
    <Svg className={className} size={size} fill="currentColor">
      <circle cx="12" cy="5" r="1.6" stroke="none" />
      <circle cx="12" cy="12" r="1.6" stroke="none" />
      <circle cx="12" cy="19" r="1.6" stroke="none" />
    </Svg>
  );
}

export function CommunitiesIcon({ className = "", size = 24 }) {
  return (
    <Svg className={className} size={size}>
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </Svg>
  );
}

export function StatusIcon({ className = "", size = 24 }) {
  return (
    <Svg className={className} size={size}>
      <circle cx="12" cy="12" r="9" strokeDasharray="2.5 3.5" />
      <circle cx="12" cy="12" r="4" />
    </Svg>
  );
}

export function ChannelsIcon({ className = "", size = 24 }) {
  return (
    <Svg className={className} size={size}>
      <path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z" />
      <path d="M15 8a5 5 0 0 1 0 8" />
      <path d="M18 5a9 9 0 0 1 0 14" />
    </Svg>
  );
}

export function CheckIcon({ className = "", size = 16 }) {
  return (
    <Svg className={className} size={size} strokeWidth={2.4}>
      <path d="M20 6 9 17l-5-5" />
    </Svg>
  );
}

export function CheckDoubleIcon({ className = "", size = 16 }) {
  return (
    <Svg className={className} size={size} strokeWidth={2.2}>
      <path d="m1 12 4 4L15 6" />
      <path d="m9 16 2 2L23 6" />
    </Svg>
  );
}

export function BackIcon({ className = "", size = 24 }) {
  return (
    <Svg className={className} size={size} strokeWidth={2}>
      <line x1="19" y1="12" x2="5" y2="12" />
      <polyline points="12 19 5 12 12 5" />
    </Svg>
  );
}

export function PhoneIcon({ className = "", size = 24 }) {
  return (
    <Svg className={className} size={size}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </Svg>
  );
}

export function VideoIcon({ className = "", size = 24 }) {
  return (
    <Svg className={className} size={size}>
      <path d="M23 7l-7 5 7 5V7z" />
      <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
    </Svg>
  );
}

export function EmojiIcon({ className = "", size = 24 }) {
  return (
    <Svg className={className} size={size}>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 14s1.5 2 4 2 4-2 4-2" />
      <line x1="9" y1="9" x2="9.01" y2="9" />
      <line x1="15" y1="9" x2="15.01" y2="9" />
    </Svg>
  );
}

export function AttachIcon({ className = "", size = 24 }) {
  return (
    <Svg className={className} size={size}>
      <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
    </Svg>
  );
}

export function SendIcon({ className = "", size = 24 }) {
  return (
    <Svg className={className} size={size}>
      <line x1="22" y1="2" x2="11" y2="13" />
      <polygon points="22 2 15 22 11 13 2 9 22 2" />
    </Svg>
  );
}

export function MicIcon({ className = "", size = 24 }) {
  return (
    <Svg className={className} size={size}>
      <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
      <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
      <line x1="12" y1="19" x2="12" y2="23" />
      <line x1="8" y1="23" x2="16" y2="23" />
    </Svg>
  );
}

export function ChatIcon({ className = "", size = 64 }) {
  return (
    <Svg className={className} size={size} strokeWidth={1.2}>
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </Svg>
  );
}