const OUT = [[60.5, 18], [76, 18], [93, 37], [93, 79], [76, 98], [60.5, 98]];
const IN = [[60.5, 35], [68, 35], [76, 45], [76, 71], [68, 81], [60.5, 81]];
const FACETS = [0, 1, 2, 3, 4].flatMap((i) =>
  [false, true].map((mirror) => ({
    points: [OUT[i], OUT[i + 1], IN[i + 1], IN[i]].map(([x, y]) => `${mirror ? 116 - x : x},${y}`).join(" "),
    fill: i % 2 ? "#E8743F" : "#B5461F",
  }))
);

/** Chillka's icon: a zero made from the mirrored facets of the site's logo. */
export default function Zero({ tile = false, className }: { tile?: boolean; className?: string }) {
  return (
    <svg viewBox={tile ? "0 0 116 116" : "21 16 74 84"} aria-hidden="true" className={className}>
      {tile && <rect width="116" height="116" rx="26" fill="#1D1A18" />}
      {FACETS.map((f) => (
        <polygon key={f.points} points={f.points} fill={f.fill} />
      ))}
    </svg>
  );
}
