import { useState } from 'react'
import ProcessingPage from './pages/ProcessingPage'
import ResultsPage from './pages/ResultsPage'
import UploadPage from './pages/UploadPage'

export default function App() {
  const [screen, setScreen] = useState('upload')
  if (screen === 'processing') return <ProcessingPage onComplete={() => setScreen('results')} />
  if (screen === 'results') return <ResultsPage onReset={() => setScreen('upload')} />
  return <UploadPage onUploaded={() => setScreen('processing')} />
}
