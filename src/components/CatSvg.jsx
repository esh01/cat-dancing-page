// 부위별로 따로 움직일 수 있도록 그룹을 나눈 고양이. 움직임은 animations.css에 있다.
export default function CatSvg() {
  return (
    <svg className="cat" viewBox="0 0 320 380" aria-hidden="true" focusable="false">
      <ellipse className="cat-shadow" cx="160" cy="352" rx="88" ry="12" />
      <g className="cat-whole">
        <path
          className="cat-tail"
          d="M212 312C282 318 292 258 262 226"
          fill="none"
          stroke="#e07f2f"
          strokeWidth="22"
          strokeLinecap="round"
        />
        <g fill="#f2994a">
          <ellipse cx="128" cy="336" rx="30" ry="16" />
          <ellipse cx="192" cy="336" rx="30" ry="16" />
          <path d="M160 178c48 0 70 58 70 104 0 38-28 58-70 58s-70-20-70-58c0-46 22-104 70-104Z" />
        </g>
        <ellipse cx="160" cy="284" rx="42" ry="46" fill="#fff1dc" />
        <g stroke="#f2994a" strokeWidth="26" strokeLinecap="round" fill="none">
          <path className="cat-arm-left" d="M112 224Q80 232 62 204" />
          <path className="cat-arm-right" d="M208 224Q240 232 258 204" />
        </g>
        <g className="cat-head">
          <path d="M82 118 80 34q0-10 9-5l49 33h44l49-33q9-5 9 5l-2 84Z" fill="#f2994a" />
          <path d="M95 82 94 52l27 18ZM225 82l1-30-27 18Z" fill="#f7b6a8" />
          <ellipse cx="160" cy="128" rx="82" ry="70" fill="#f2994a" />
          <g stroke="#c9651b" strokeWidth="8" strokeLinecap="round">
            <path d="M160 66v24M138 70l4 18M182 70l-4 18" />
          </g>
          <ellipse cx="160" cy="158" rx="38" ry="27" fill="#fff1dc" />
          <g className="cat-eyes">
            <ellipse cx="124" cy="126" rx="11" ry="14" fill="#2b1d16" />
            <ellipse cx="196" cy="126" rx="11" ry="14" fill="#2b1d16" />
            <circle cx="128" cy="121" r="4" fill="#fff" />
            <circle cx="200" cy="121" r="4" fill="#fff" />
          </g>
          <path d="M151 145h18q3 0 1 3l-8 8q-2 2-4 0l-8-8q-2-3 1-3Z" fill="#e8697b" />
          <g stroke="#2b1d16" strokeWidth="3" strokeLinecap="round" fill="none">
            <path d="M160 157v5q-2 10-15 8M160 162q2 10 15 8" />
            <path d="M104 150 66 144M104 160l-38 6M216 150l38-6M216 160l38 6" />
          </g>
        </g>
        <path d="M112 190q48 22 96 0" stroke="#1f6f78" strokeWidth="11" strokeLinecap="round" fill="none" />
        <circle cx="160" cy="208" r="10" fill="#ffd166" />
      </g>
    </svg>
  )
}
