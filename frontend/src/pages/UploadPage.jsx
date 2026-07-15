import { useState } from 'react'

import JDTextarea from '../components/JDTextarea'
import ResumeDropzone from '../components/ResumeDropzone'
import { uploadResume } from '../services/api'

export default function UploadPage({ onUploaded }) {
  const [file, setFile] = useState(null)
  const [jdText, setJdText] = useState('')
  const [isUploading, setIsUploading] = useState(false)
  const [error, setError] = useState('')
  const canCalibrate = file && jdText.trim() && !isUploading

  async function handleCalibrate() {
    if (!canCalibrate) return
    setError(''); setIsUploading(true)
    try {
      const { resume_id, extracted_text } = await uploadResume(file)
      console.log('resume_id:', resume_id); console.log('extracted_text:', extracted_text)
      onUploaded?.({ resumeId: resume_id, jdText, extractedText: extracted_text })
    } catch (requestError) { setError(requestError.message) } finally { setIsUploading(false) }
  }

  return <main className="min-h-screen overflow-hidden bg-ink px-5 py-8 text-mist sm:px-10 sm:py-10 lg:px-20 lg:py-12"><div className="mx-auto max-w-[1280px]"><header className="flex items-center justify-between border-b border-line pb-6"><p className="font-display text-lg font-bold tracking-[-0.04em] text-lime">CALIBRATE</p><p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">01 / Profile intake</p></header><section className="grid gap-10 py-16 lg:grid-cols-12 lg:gap-6 lg:py-20"><div className="lg:col-span-5"><p className="text-xs font-semibold uppercase tracking-[0.12em] text-lime">Role-specific resume intelligence</p><h1 className="mt-5 font-display text-5xl font-bold leading-[0.96] tracking-[-0.045em] text-mist sm:text-6xl lg:text-[76px]">Find the fit. <span className="text-lime">Close the gap.</span></h1><p className="mt-7 max-w-md text-lg leading-7 text-muted">A precise reading of your resume against one specific opportunity.</p></div><div className="lg:col-span-1" /><div className="lg:col-span-6"><p className="mb-8 text-sm leading-6 text-muted">Start with the two documents that define the conversation. We’ll identify what already aligns and where to focus next.</p><div className="grid gap-7"><ResumeDropzone onFileSelect={setFile} /><JDTextarea value={jdText} onChange={(event) => setJdText(event.target.value)} /></div></div></section><div className="flex flex-col justify-between gap-5 border-t border-line pt-6 sm:flex-row sm:items-center">{error && <div role="alert" className="border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-danger">{error}</div>}<button type="button" disabled={!canCalibrate} onClick={handleCalibrate} className="lime-glow ml-auto rounded-full bg-lime px-7 py-3.5 text-sm font-semibold text-[#151f00] transition hover:bg-[#d0ff3b] disabled:cursor-not-allowed disabled:bg-panel-high disabled:text-muted disabled:shadow-none">{isUploading ? 'Reading resume...' : 'Calibrate profile'}</button></div></div></main>
}
