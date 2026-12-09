import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { cleanPath, fromLegacyPath } from './pages/wellness/pages'

// 예전 주소(…/#/wellness/brand)로 들어오면 화면을 그리기 전에 지금 주소(/brand)로 바꿔 둔다.
// 저장해 둔 링크나 다른 곳에 걸린 링크가 그대로 열리게 하기 위해서다.
if (window.location.hash.startsWith('#/')) {
  const [path, query = ''] = window.location.hash.slice(1).split('?')
  window.history.replaceState(null, '', fromLegacyPath(path) + (query ? `?${query}` : ''))
} else if (window.location.pathname !== cleanPath(window.location.pathname)) {
  // 주소 끝에 '/'가 붙어 들어오면(/brand/) 떼어 둔다
  window.history.replaceState(null, '', cleanPath(window.location.pathname) + window.location.search + window.location.hash)
}

// 새로고침하면 브라우저가 보던 자리로 되돌아가지 않고 항상 맨 위(첫 화면)에서 시작한다.
// 페이지 사이 이동 뒤 자리는 웰니스 레이아웃(arrivePage)이 맞춘다.
if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual'
window.scrollTo(0, 0)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
