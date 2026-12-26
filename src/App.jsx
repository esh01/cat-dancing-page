import AnimationControls from './components/AnimationControls.jsx'
import DancingCat from './components/DancingCat.jsx'
import Layout from './components/Layout.jsx'
import { useAnimation } from './hooks/useAnimation.js'

export default function App() {
  const { playing, toggle, dance, setDance, speed, setSpeed } = useAnimation()

  return (
    <Layout>
      <DancingCat playing={playing} dance={dance} speed={speed} onToggle={toggle} />
      <AnimationControls
        playing={playing}
        onToggle={toggle}
        dance={dance}
        onDanceChange={setDance}
        speed={speed}
        onSpeedChange={setSpeed}
      />
    </Layout>
  )
}
