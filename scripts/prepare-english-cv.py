"""Build the public English translation of the existing French CV.

Requires reportlab and PyMuPDF. Keeps the French source unchanged.
Run from the repository root: python scripts/prepare-english-cv.py
"""

from io import BytesIO
from pathlib import Path
import hashlib

import pymupdf
from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.utils import ImageReader
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer


ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "public/cv/Mehdi-Chmiti-CV.pdf"
OUTPUT = ROOT / "public/cv/Mehdi-Chmiti-CV-EN.pdf"
PORTFOLIO = "https://portfolio-personnel-it-mehdi-chmiti.vercel.app/"
FONT_DIR = Path("C:/Windows/Fonts")
pdfmetrics.registerFont(TTFont("CVArial", str(FONT_DIR / "arial.ttf")))
pdfmetrics.registerFont(TTFont("CVArialBold", str(FONT_DIR / "arialbd.ttf")))
pdfmetrics.registerFontFamily("CVArial", normal="CVArial", bold="CVArialBold")

source_hash = hashlib.sha256(SOURCE.read_bytes()).hexdigest()
source_pdf = pymupdf.open(SOURCE)
images = source_pdf[0].get_images(full=True)
portrait = ImageReader(BytesIO(source_pdf.extract_image(images[0][0])["image"])) if images else None
source_pdf.close()

blue = colors.HexColor("#153e57")
body = ParagraphStyle(
    "Body", fontName="CVArial", fontSize=9.6, leading=12.2,
    textColor=colors.HexColor("#171717"), alignment=TA_LEFT,
    spaceAfter=4,
)
heading = ParagraphStyle(
    "Heading", parent=body, fontName="CVArialBold", fontSize=10.4,
    leading=13, spaceBefore=8, spaceAfter=6,
)


def header(canvas, doc):
    canvas.setTitle("Mehdi Chmiti - AI & Data CV - English")
    canvas.setAuthor("Mehdi Chmiti")
    canvas.setFont("CVArialBold", 26)
    canvas.drawString(45.4, 792, "Mehdi CHMITI")
    canvas.setFont("CVArial", 9.5)
    canvas.drawString(45.4, 769, "Final-year Computer Engineering Student | EMSI Casablanca")
    canvas.drawString(45.4, 754, "AI & Data specialisation | Final-year internship / entry-level opportunities")
    canvas.setFillColor(blue)
    canvas.drawString(45.4, 739, "Casablanca | mehdi.chmiti.ing@gmail.com")
    canvas.linkURL("mailto:mehdi.chmiti.ing@gmail.com", (103, 736, 295, 749), relative=0)
    canvas.drawString(45.4, 724, "linkedin.com/in/mehdi-chmiti | github.com/mccrking")
    canvas.linkURL("https://www.linkedin.com/in/mehdi-chmiti", (45.4, 721, 211, 734), relative=0)
    canvas.linkURL("https://github.com/mccrking", (221, 721, 335, 734), relative=0)
    if portrait:
        canvas.drawImage(portrait, 465, 746, width=80, height=60, preserveAspectRatio=True, anchor="c", mask="auto")
    canvas.setFillColor(colors.black)


story = []


def section(title, paragraphs):
    story.append(Paragraph(title, heading))
    story.extend(Paragraph(text, body) for text in paragraphs)


section("PROFILE", [
    "Final-year computer engineering student specialising in AI &amp; Data, with projects in generative AI, machine learning and data pipelines. Experience with Python and web development, from prototyping to business application integration. Seeking a final-year internship or an entry-level AI &amp; Data opportunity.",
])
section("INTERNSHIP EXPERIENCE", [
    "<b>MIFA AI | MIFA Motors Yamaha Morocco</b><br/>Internship: 9 July - 9 September 2026<br/>Developed a multilingual LLM/RAG sales assistant (French, English and Arabic), with product catalogue and document retrieval, recommendations and conversational memory. Administration, access roles and automated tests.<br/>Local implementation: Next.js, TypeScript, Prisma, SQLite. Target architecture: Docker, PostgreSQL, pgvector and Redis.",
    "<b>Primary System Technology | Internship - July 2025</b><br/>Developed a network monitoring and automatic device discovery platform in a two-person team.<br/>Python, Flask, Nmap, SQLite, HTML/CSS/JavaScript.",
    "<b>Ets Consult | Internship - July 2024</b><br/>Built the interface of a mini-ERP for real estate and construction project management.<br/>Python, Flask, HTML/CSS/JavaScript.",
])
section("SELECTED AI &amp; DATA PROJECTS", [
    "<b>MediaPulse 360</b> - Automated news monitoring: RSS collection, cleaning and Bronze/Silver/Gold architecture. Python, Airflow, MinIO, PostgreSQL, Streamlit, Docker.",
    "<b>RecoMate</b> - Hybrid movie and product recommendations using content-based filtering (TF-IDF) and collaborative filtering. Python, scikit-learn, FastAPI, Streamlit.",
    "<b>FraudGuard</b> - Transaction classification using logistic regression and random forests; class imbalance handling with SMOTE and precision-recall evaluation.",
    "<b>Hotel Booking Data Mining</b> - Cancellation prediction using Hotel Booking Demand: exploration, cleaning, feature engineering and binary classification.",
])
section("TECHNICAL SKILLS", [
    "<b>Development</b> &nbsp; Python, SQL, TypeScript, JavaScript; Flask, FastAPI, Django, Next.js.<br/>"
    "<b>AI &amp; analysis</b> &nbsp; Pandas, scikit-learn, supervised models, Deep Learning, NLP, LLMs, RAG, TF-IDF.<br/>"
    "<b>Data</b> &nbsp; ETL, Airflow, MinIO, PostgreSQL, pgvector, SQLite, MySQL, Prisma, Redis.<br/>"
    "<b>Tools &amp; quality</b> &nbsp; Docker, Git, REST APIs, Postman, automated tests, Streamlit.",
])
section("EDUCATION", [
    "<b>EMSI Casablanca</b> - Computer Engineering programme, fifth year, AI &amp; Data specialisation.<br/>"
    "<b>Lahlou School, Casablanca</b> - Baccalaureate in Mathematical Sciences B.",
])
section("LANGUAGES", ["French B2 | English B2 | Arabic: native"])
story.append(Spacer(1, 6))
story.append(Paragraph(f'<b>Portfolio:</b> <link href="{PORTFOLIO}" color="#153e57">portfolio-personnel-it-mehdi-chmiti.vercel.app</link>', body))

doc = SimpleDocTemplate(
    str(OUTPUT), pagesize=(595.276, 841.89),
    leftMargin=45.4, rightMargin=45.4, topMargin=144, bottomMargin=35,
)
doc.build(story, onFirstPage=header)
assert hashlib.sha256(SOURCE.read_bytes()).hexdigest() == source_hash
check = pymupdf.open(OUTPUT)
assert len(check) == 1, f"Expected one page, got {len(check)}"
text = check[0].get_text()
for required in ["MIFA", "9 July", "9 September 2026", "MediaPulse", "LANGUAGES", "portfolio-personnel"]:
    assert required in text, required
assert len(check[0].get_links()) == 4
preview = ROOT / "tmp/pdfs/english-cv-preview.png"
preview.parent.mkdir(parents=True, exist_ok=True)
check[0].get_pixmap(matrix=pymupdf.Matrix(1.5, 1.5)).save(str(preview))
print(f"Created {OUTPUT}; one page, selectable text, four verified links; French source unchanged.")
