/** Festive Christmas banner strip for the sticky masthead (same slot as Diwali). */
export default function MerryChristmasBar() {
  return (
    <div className="merry-christmas-bar" role="img" aria-label="Merry Christmas">
      {/* Native img so the festive banner always fills the strip cleanly. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className="merry-christmas-banner-img"
        src="/images/festivals/merry-christmas-banner.jpg"
        alt="Merry Christmas festive lights, trees, and candy cane border"
      />
    </div>
  );
}
