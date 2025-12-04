export default function FolderIcon({
  size = 24,
  className = "",
  ...rest
}) {
  const w = typeof size === "number" ? `${size}px` : size;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={w}
      height={w}
      viewBox="0 0 24 24"
      className={`${className}`}
      {...rest}
    >
      <path
        d="M3 7h5l2 2h11v9a2 2 0 0 1-2 2H4a1 1 0 0 1-1-1V7z"
        fill="#FFEB3B"
        stroke="#FBC02D"
        strokeWidth="1.5"
      />
      <path
        d="M3 7V6a2 2 0 0 1 2-2h4l2 3"
        fill="#FFEB3B"
        stroke="#FBC02D"
        strokeWidth="1.5"
      />
    </svg>
  );
}
