import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import LoginForm from "./LoginForm";
function App() {
  return (
    <div style={{maxWidth : 320 ,margin :"40 px auto"}}>
      <LoginForm/>
    </div>
  )
}
export default App;
