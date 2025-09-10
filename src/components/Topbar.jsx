import { memo } from 'react'

const Topbar = memo(function Topbar() {
  return (
    <header className="topbar">
      <a className="logo-text" href="#skills">RESUME</a>
      <a 
        className="resume-btn" 
        target="_blank" 
        href="https://drive.google.com/file/d/11ZpVWBbmtshWuKKM4AHYIl3IqM_DFX5c/view?usp=sharing" 
        rel="noreferrer"
      >DOWNLOAD MY FULL RESUME</a>
    </header>
  )
})

export default Topbar

