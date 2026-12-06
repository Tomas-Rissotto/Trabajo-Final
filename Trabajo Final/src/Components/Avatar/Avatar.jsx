import "./Avatar.css";

const COLORS = [
  "#dfa0a0",
  "#a0c4df",
  "#a0dfb9",
  "#dfc9a0",
  "#c9a0df",
  "#a0dfd6",
  "#dfa0c9",
  "#b8c9a0",
];

function getInitials(name = "") {
  const parts = name.trim().split(/\s+/).filter(Boolean);

  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();

  return (
    parts[0].charAt(0) + parts[parts.length - 1].charAt(0)
  ).toUpperCase();
}

function getColor(name = "") {
  let hash = 0;

  for (let index = 0; index < name.length; index += 1) {
    hash = name.charCodeAt(index) + ((hash << 5) - hash);
  }

  return COLORS[Math.abs(hash) % COLORS.length];
}

export default function Avatar({ name = "", size = 49 }) {
  return (
    <div
      className="avatar"
      style={{
        width: size,
        height: size,
        backgroundColor: getColor(name),
        fontSize: size * 0.38,
      }}
      aria-hidden="true"
    >
      {getInitials(name)}
    </div>
  );
}