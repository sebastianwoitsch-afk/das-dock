"""Baut index.html aus quelle.html und bettet die Schrift ein. Aufruf: python3 bau.py"""
import base64
from pathlib import Path

ordner = Path(__file__).parent
schrift = base64.b64encode((ordner / "schrift/lexend-latin-wght-normal.woff2").read_bytes()).decode()
html = (ordner / "quelle.html").read_text(encoding="utf-8").replace("{{FONT}}", schrift)
(ordner / "index.html").write_text(html, encoding="utf-8")
print("index.html ist fertig.")
