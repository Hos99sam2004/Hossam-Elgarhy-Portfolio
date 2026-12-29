export function MiniQR({ className = "" }: { className?: string }) {
  const size = 13;
  const rects: { r: number; c: number }[] = [];
  const inFinder = (r: number, c: number) =>
    (r < 3 && c < 3) || (r < 3 && c > size - 4) || (r > size - 4 && c < 3);

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const on = inFinder(r, c)
        ? true
        : ((r * 7 + c * 11 + r * c * 3 + (r ^ c)) % 5 < 2 && !(r >= 4 && r <= 5 && c >= 4 && c <= 6));
      if (on) rects.push({ r, c });
    }
  }

  return (
    <svg viewBox={`0 0 ${size} ${size}`} className={className} aria-hidden="true" shapeRendering="crispEdges">
      {rects.map(({ r, c }) => (
        <rect key={`${r}-${c}`} x={c + 0.08} y={r + 0.08} width={0.84} height={0.84} fill="currentColor" />
      ))}
    </svg>
  );
}
