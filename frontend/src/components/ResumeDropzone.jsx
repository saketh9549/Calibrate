import { useRef, useState } from 'react'

const ACCEPTED_EXTENSIONS = ['.pdf', '.docx']

function isSupportedFile(file) {
  return ACCEPTED_EXTENSIONS.some((extension) =>
    file.name.toLowerCase().endsWith(extension),
  )
}

export default function ResumeDropzone({ onFileSelect }) {
  const inputRef = useRef(null)
  const [selectedFile, setSelectedFile] = useState(null)
  const [error, setError] = useState('')
  const [isDragging, setIsDragging] = useState(false)

  const selectFile = (file) => {
    if (!file) return

    if (!isSupportedFile(file)) {
      setSelectedFile(null)
      setError('Choose a PDF or DOCX resume.')
      onFileSelect(null)
      return
    }

    setError('')
    setSelectedFile(file)
    onFileSelect(file)
  }

  return (
    <div>
      <label className="mb-3 block text-xs font-semibold uppercase tracking-[0.12em] text-muted">01 — Resume</label>
      <div
        className={`flex min-h-[300px] cursor-pointer flex-col items-center justify-center rounded-md border border-dashed px-6 text-center transition ${
          isDragging
            ? 'border-lime bg-lime/10'
            : 'border-line bg-panel/60 hover:border-violet'
        }`}
        role="button"
        tabIndex={0}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') inputRef.current?.click()
        }}
        onDragEnter={(event) => {
          event.preventDefault()
          setIsDragging(true)
        }}
        onDragOver={(event) => event.preventDefault()}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(event) => {
          event.preventDefault()
          setIsDragging(false)
          selectFile(event.dataTransfer.files[0])
        }}
      >
        <svg className="mb-5 h-8 w-8 text-lime" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 16V4m0 0-4 4m4-4 4 4M5 14v4.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V14" />
        </svg>
        <p className="text-base font-medium text-mist">
          {selectedFile ? selectedFile.name : 'Drop your resume here'}
        </p>
        <p className="mt-2 text-sm text-muted">
          {selectedFile ? 'Click to replace it' : 'or click to browse · PDF or DOCX'}
        </p>
        <input
          ref={inputRef}
          className="sr-only"
          type="file"
          accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          onChange={(event) => selectFile(event.target.files[0])}
        />
      </div>
      {error && <p className="mt-2 text-sm text-danger">{error}</p>}
    </div>
  )
}
