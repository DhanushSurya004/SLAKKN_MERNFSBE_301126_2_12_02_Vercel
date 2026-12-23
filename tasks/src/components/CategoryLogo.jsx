const CategoryLogo = ({ folder }) => {
  return (
    <>
      {folder === "JS" ? (
        <div className="grid size-[76px] shrink-0 content-end justify-items-end rounded-lg bg-[#f7df1e] px-[7px] py-1 text-[2.2rem] font-extrabold leading-none text-[#111]" role="img" aria-label="JavaScript logo">JS</div>
      ) : (
        <div className="grid size-[76px] shrink-0 place-items-center text-[#61dafb]">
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
