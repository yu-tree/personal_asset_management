import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './app/App'

// 👇 스타일 파일들을 여기서 하나씩 직접 불러옵니다 (순서 중요!)
// import './styles/theme.css'
import './styles/index.css' 

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)