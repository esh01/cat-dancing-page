export default function Layout({ children }) {
  return (
    <main className="layout">
      <header>
        <h1>춤추는 고양이</h1>
        <p>고양이를 누르면 춤을 추거나 멈춥니다.</p>
      </header>
      {children}
    </main>
  )
}
