const CategoryLogo = ({ folder }) => {
  return (
    <>
      {folder === "JS" ? (
        <div className="category-logo js-logo" role="img" aria-label="JavaScript logo">JS</div>
      ) : (
        <div className="category-logo react-logo">
          <svg viewBox="-110 -100 220 200" role="img" aria-label="React logo">
            <g fill="none" stroke="currentColor" strokeWidth="8">
              <ellipse rx="96" ry="36" />
              <ellipse rx="96" ry="36" transform="rotate(60)" />
              <ellipse rx="96" ry="36" transform="rotate(120)" />
            </g>
            <circle r="15" fill="currentColor" />
          </svg>
        </div>
      )}
    </>
  )
}


export default CategoryLogo
