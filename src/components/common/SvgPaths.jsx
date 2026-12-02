import React from "react";

export default function SvgPaths({
  paths,
  viewBox = "0 0 160 100",
  className,
}) {
  return (
    <svg
      viewBox={viewBox}
      preserveAspectRatio="xMaxYMax meet"
      className={className}
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      {paths.map(({ d, ...style }) => (
        <path key={d} d={d} {...style} />
      ))}
    </svg>
  );
}
