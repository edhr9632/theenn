/** Hanging Christmas ornaments for the LIVE top bar (Diwali-style corner décor). */
export default function ChristmasHangings() {
  return (
    <>
      <span className="xmas-hang xmas-hang--left" aria-hidden="true">
        <span className="xmas-hang-cord" />
        <span className="xmas-hang-figure xmas-hang-figure--santa">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/festivals/christmas-hanging-santa.png"
            alt=""
            width={120}
            height={132}
            draggable={false}
          />
        </span>
      </span>

      <span className="xmas-hang xmas-hang--right" aria-hidden="true">
        <span className="xmas-hang-cord" />
        <span className="xmas-hang-figure xmas-hang-figure--snowman">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/festivals/christmas-hanging-snowman.png"
            alt=""
            width={120}
            height={132}
            draggable={false}
          />
          <span className="xmas-lantern-glow" />
        </span>
      </span>
    </>
  );
}
