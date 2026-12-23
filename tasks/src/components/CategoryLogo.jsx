const CategoryLogo = ({ folder }) => {
  return (
    <>
      {folder === "JS" ? (
        <div className="grid size-20 shrink-0 content-end justify-items-end rounded-lg bg-yellow-400 px-2 py-1 text-4xl font-extrabold leading-none text-neutral-950" role="img" aria-label="JavaScript logo">JS</div>
      ) : (
        <div className="grid size-20 shrink-0 place-items-center text-cyan-400">
          <svg className="size-full" viewBox="-110 -100 220 200" role="img" aria-label="React logo">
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
