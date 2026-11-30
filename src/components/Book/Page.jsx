import { forwardRef, memo } from "react";

/**
 * Page component representing a single page in the book
 * Supports 3D flip animation with front and back faces
 */
const Page = memo(forwardRef(
  ({
    children,
    backContent,
    isFlipped,
    zIndex,
    isCover,
    isActive,
    isLeftVisible,
    isFlipping,
    mobileSide,
    onClick,
    onKeyDown,
    showFlipHint,
  }, ref) => {
    const pageClasses = [
      "page",
      isFlipped ? "flipped" : "",
      isCover ? "cover-page" : "",
      isActive ? "active" : "",
      isFlipping ? "flipping" : "",
      mobileSide === "back" ? "mobile-show-back" : "mobile-show-front",
    ]
      .filter(Boolean)
      .join(" ");

    const isVisible = isActive || isLeftVisible;

    return (
      <div
        ref={ref}
        className={pageClasses}
        style={{ zIndex }}
        onClick={onClick}
        onKeyDown={onKeyDown}
        aria-hidden={!isVisible}
      >
        {/* Front side of the page (right side when open on desktop) */}
        <div className="page-front" aria-hidden={!isActive || mobileSide === "back"}>
          <div className="page-content">{children}</div>

          {showFlipHint && (
            <span className="flip-hint" aria-hidden="true">
              {isCover ? "Click to open" : "Click to turn"}
            </span>
          )}
        </div>

        {/* Back side of the page (left side when flipped on desktop, or back tab on mobile) */}
        <div
          className="page-back"
          aria-hidden={!isLeftVisible && (!isActive || mobileSide !== "back")}
        >
          <div className="page-content">{backContent}</div>
        </div>
      </div>
    );
  },
));

Page.displayName = "Page";

export default Page;
