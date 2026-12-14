type Props = { light?: string; dark?: string; className?: string };

export default function Logo({ light = "#E8743F", dark = "#B5461F", className }: Props) {
  return (
    <svg viewBox="109 23 249 285" aria-hidden="true" className={className}>
      <polygon points="141,33 226,33 226,298" fill={dark} />
      <polygon points="119,94 162,49 226,298" fill={light} />
      <polygon points="326,33 241,33 241,298" fill={dark} />
      <polygon points="348,94 305,49 241,298" fill={light} />
    </svg>
  );
}
