import './App.css'
import { LanguageProvider } from './components/ui/LanguageContext'
import { ThemeProvider } from './components/ui/ThemeContext'
import { LandingPage } from './pages/LandingPage'

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <LandingPage />
      </LanguageProvider>
    </ThemeProvider>
  )
}

export default App
