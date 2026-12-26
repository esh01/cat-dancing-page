import { DANCES, SPEEDS } from '../hooks/useAnimation.js'

function Choice({ legend, name, options, value, onChange }) {
  return (
    <fieldset>
      <legend>{legend}</legend>
      <div className="options">
        {options.map((o) => (
          <label key={o.value}>
            <input
              type="radio"
              name={name}
              checked={o.value === value}
              onChange={() => onChange(o.value)}
            />
            <span>{o.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

const DANCE_OPTIONS = DANCES.map((d) => ({ value: d.id, label: d.label }))

export default function AnimationControls({
  playing,
  onToggle,
  dance,
  onDanceChange,
  speed,
  onSpeedChange,
}) {
  return (
    <section className="controls" aria-label="춤 조절">
      <button type="button" className="toggle" onClick={onToggle}>
        {playing ? '멈추기' : '춤추기'}
      </button>
      <Choice legend="춤" name="dance" options={DANCE_OPTIONS} value={dance} onChange={onDanceChange} />
      <Choice legend="속도" name="speed" options={SPEEDS} value={speed} onChange={onSpeedChange} />
      <p className="hint">스페이스바로 시작/정지, 숫자 1~5로 춤 선택</p>
    </section>
  )
}
