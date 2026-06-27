from pathlib import Path
import sys

def extract_pdf(path: Path) -> str:
    import fitz  # pymupdf
    doc = fitz.open(path)
    pages = []
    for i, page in enumerate(doc, start=1):
        text = page.get_text("text")
        pages.append(f"\n\n# Page {i}\n\n{text}")
    return "\n".join(pages)

def extract_docx(path: Path) -> str:
    from docx import Document
    doc = Document(path)
    parts = []

    for p in doc.paragraphs:
        text = p.text.strip()
        if text:
            parts.append(text)

    for ti, table in enumerate(doc.tables, start=1):
        parts.append(f"\n\n# Table {ti}\n")
        for row in table.rows:
            cells = [cell.text.strip().replace("\n", " ") for cell in row.cells]
            parts.append(" | ".join(cells))

    return "\n\n".join(parts)

def main():
    if len(sys.argv) < 2:
        print("Usage: python scripts/extract_docs.py <file.pdf|file.docx>")
        sys.exit(1)

    path = Path(sys.argv[1])
    if not path.exists():
        raise FileNotFoundError(path)

    suffix = path.suffix.lower()
    if suffix == ".pdf":
        text = extract_pdf(path)
    elif suffix == ".docx":
        text = extract_docx(path)
    else:
        raise ValueError(f"Unsupported file type: {suffix}")

    out = path.with_suffix(path.suffix + ".md")
    out.write_text(text, encoding="utf-8")
    print(f"Extracted to: {out}")

if __name__ == "__main__":
    main()