interface ProgressSegmentsProps {
  total: number;
  current: number;
}

export function ProgressSegments({ total, current }: ProgressSegmentsProps) {
  return (
    <div className="ob-segs">
      {Array.from({ length: total }).map((_, index) => (
        <span
          key={index}
          className={[
            "seg",
            index < current ? "done" : "",
            index === current ? "cur" : "",
          ]
            .filter(Boolean)
            .join(" ")}
        />
      ))}
    </div>
  );
}
