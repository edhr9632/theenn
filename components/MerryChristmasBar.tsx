/** Festive Christmas GIF banner strip for the sticky masthead (same slot as Diwali). */
export default function MerryChristmasBar() {
  return (
    <div className="merry-christmas-bar merry-christmas-bar--gif" role="img" aria-label="Merry Christmas">
      {/* Native img so animated GIF loops correctly (next/image can flatten GIFs). */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className="merry-christmas-banner-img"
        src="/gif/merry-christmas-banner.gif"
        alt="Merry Christmas festive lights, trees, and candy cane border"
      />
    </div>
  );
}
