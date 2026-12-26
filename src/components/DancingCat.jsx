import CatSvg from './CatSvg.jsx'

export default function DancingCat({ playing, dance, speed, onToggle }) {
  return (
    <button
      type="button"
      className={`stage dance-${dance} ${playing ? '' : 'is-paused'}`}
      style={{ '--beat': `${0.8 / speed}s` }}
      onClick={onToggle}
      aria-label={playing ? '고양이 춤 멈추기' : '고양이 춤 시작하기'}
    >
      <CatSvg />
    </button>
  )
}
