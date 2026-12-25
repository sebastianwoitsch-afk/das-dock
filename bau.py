"""Baut index.html aus quelle.html: bettet die Schrift ein und trägt die Version ein. Aufruf: python3 bau.py"""
import base64
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

ordner = Path(__file__).parent
schrift = base64.b64encode((ordner / "schrift/lexend-latin-wght-normal.woff2").read_bytes()).decode()
version = datetime.now(ZoneInfo("Europe/Berlin")).strftime("%d.%m.%Y, %H:%M:%S")
html = (ordner / "quelle.html").read_text(encoding="utf-8")
html = html.replace("{{FONT}}", schrift).replace("{{VERSION}}", version)
(ordner / "index.html").write_text(html, encoding="utf-8")
print("index.html ist fertig, Version vom", version)
