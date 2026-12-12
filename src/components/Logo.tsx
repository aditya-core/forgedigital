/* Forge Digital mark: three quick ink strokes, the top one in burnt orange. */
export default function Logo(): React.JSX.Element {
  return (
    <span className="logo">
      <svg className="logo-mark" viewBox="0 0 28 28" aria-hidden="true" focusable="false">
        <path d="M5 10.4L23 7.2" stroke="var(--orange)" strokeWidth="3.4" />
        <path d="M5.6 16.6L18.6 14.4" stroke="currentColor" strokeWidth="2.6" />
        <path d="M6.2 22.6L14.2 21.2" stroke="currentColor" strokeWidth="2.4" />
      </svg>
      <span className="logo-word">Forge Digital</span>
    </span>
  );
}
