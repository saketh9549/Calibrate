const API_BASE_URL = 'http://localhost:8000'

export async function uploadResume(file) {
  const formData = new FormData()
  formData.append('file', file)

  const response = await fetch(`${API_BASE_URL}/resume/upload`, {
    method: 'POST',
    body: formData,
  })

  const payload = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw new Error(payload.detail || 'Unable to upload and read this resume.')
  }

  return payload
}
