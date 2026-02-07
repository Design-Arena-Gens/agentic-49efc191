'use client'

import { useState } from 'react'
import jsPDF from 'jspdf'

export default function Home() {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [fontSize, setFontSize] = useState('12')
  const [showPreview, setShowPreview] = useState(false)

  const generatePDF = () => {
    const doc = new jsPDF()

    // Set font size for title
    doc.setFontSize(20)
    doc.setFont('helvetica', 'bold')

    // Add title
    const pageWidth = doc.internal.pageSize.getWidth()
    const titleLines = doc.splitTextToSize(title || 'Untitled Document', pageWidth - 40)
    doc.text(titleLines, 20, 20)

    // Set font size for content
    doc.setFontSize(parseInt(fontSize))
    doc.setFont('helvetica', 'normal')

    // Add content with word wrapping
    const contentLines = doc.splitTextToSize(content || 'No content provided.', pageWidth - 40)

    let yPosition = 40
    const lineHeight = parseInt(fontSize) * 0.4
    const pageHeight = doc.internal.pageSize.getHeight()

    contentLines.forEach((line: string) => {
      if (yPosition > pageHeight - 20) {
        doc.addPage()
        yPosition = 20
      }
      doc.text(line, 20, yPosition)
      yPosition += lineHeight
    })

    // Add footer with page numbers
    const pageCount = doc.getNumberOfPages()
    doc.setFontSize(10)
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i)
      doc.text(
        `Page ${i} of ${pageCount}`,
        pageWidth / 2,
        pageHeight - 10,
        { align: 'center' }
      )
    }

    // Save the PDF
    const fileName = title ? `${title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.pdf` : 'document.pdf'
    doc.save(fileName)
  }

  return (
    <div className="container">
      <h1>PDF Generator</h1>
      <p className="subtitle">Create beautiful PDFs instantly</p>

      <div className="form-group">
        <label htmlFor="title">Document Title</label>
        <input
          type="text"
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter document title..."
        />
      </div>

      <div className="form-group">
        <label htmlFor="content">Content</label>
        <textarea
          id="content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Enter your content here..."
        />
      </div>

      <div className="form-group">
        <label htmlFor="fontSize">Font Size</label>
        <select
          id="fontSize"
          value={fontSize}
          onChange={(e) => setFontSize(e.target.value)}
        >
          <option value="10">Small (10pt)</option>
          <option value="12">Normal (12pt)</option>
          <option value="14">Large (14pt)</option>
          <option value="16">Extra Large (16pt)</option>
        </select>
      </div>

      <div className="button-group">
        <button onClick={() => setShowPreview(!showPreview)}>
          {showPreview ? 'Hide Preview' : 'Show Preview'}
        </button>
        <button onClick={generatePDF}>
          Generate PDF
        </button>
      </div>

      {showPreview && (
        <div className="preview">
          <h3>Preview</h3>
          <div className="preview-content" style={{ fontSize: `${fontSize}px` }}>
            <h2>{title || 'Untitled Document'}</h2>
            <p>{content || 'No content provided.'}</p>
          </div>
        </div>
      )}
    </div>
  )
}
