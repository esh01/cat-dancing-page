import { useCallback, useEffect, useState } from 'react'

export const DANCES = [
  { id: 'mix', label: '메들리' },
  { id: 'sway', label: '흔들기' },
  { id: 'jump', label: '점프' },
  { id: 'spin', label: '회전' },
  { id: 'pulse', label: '커졌다 작아졌다' },
]

export const SPEEDS = [
  { value: 0.6, label: '느리게' },
  { value: 1, label: '보통' },
  { value: 1.6, label: '빠르게' },
]

export function useAnimation() {
  // 동작 줄이기를 켠 사용자에게는 멈춘 상태로 시작한다.
  const [playing, setPlaying] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [dance, setDance] = useState('mix')
  const [speed, setSpeed] = useState(1)
  const toggle = useCallback(() => setPlaying((p) => !p), [])

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return
      // 버튼과 라디오는 스페이스바를 직접 처리하므로 중복 토글을 막는다.
      if (e.code === 'Space' && !e.target.closest?.('button, input')) {
        e.preventDefault()
        toggle()
        return
      }
      const picked = /^[1-9]$/.test(e.key) && DANCES[Number(e.key) - 1]
      if (picked) setDance(picked.id)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [toggle])

  return { playing, toggle, dance, setDance, speed, setSpeed }
}
