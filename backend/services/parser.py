from pathlib import Path

import pdfplumber
from docx import Document


def extract_text_from_pdf(file_path: str) -> str:
    """Extract text from every page of a PDF file."""
    with pdfplumber.open(file_path) as pdf:
        return "\n".join(page.extract_text() or "" for page in pdf.pages).strip()


def extract_text_from_docx(file_path: str) -> str:
    """Extract non-empty paragraph text from a DOCX file."""
    document = Document(file_path)
    return "\n".join(paragraph.text for paragraph in document.paragraphs if paragraph.text).strip()


def parse_resume(file_path: str, filename: str) -> str:
    """Parse a supported resume file using its original filename extension."""
    extension = Path(filename).suffix.lower()
    if extension == ".pdf":
        return extract_text_from_pdf(file_path)
    if extension == ".docx":
        return extract_text_from_docx(file_path)
    raise ValueError("Unsupported file type. Please upload a PDF or DOCX resume.")
