# -*- coding: utf-8 -*-
"""Kérdések Margónak: .docx + .md generálása a kerdesek_data.py-ból."""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kerdesek_data import (SECTIONS, HERO_A, HERO_B, FOTO_INTRO, FE_Q, FE, FN_INTRO, FN,
                           FN_TOVABBI, FM, FK_INTRO, FK)

from PIL import Image, ImageOps
from docx import Document
from docx.enum.section import WD_ORIENT
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor

REPO = str(__import__("pathlib").Path(__file__).resolve().parents[2])
ORIG = os.path.join(REPO, "_foto-eredeti")
WEBP = os.path.join(REPO, "public/assets/img/foto")
SCR = os.path.dirname(os.path.abspath(__file__))
THUMBS = os.path.join(SCR, "thumbs")
OUT_DOCX = os.path.join(REPO, "_margonak/kerdesek-margonak-2026-12.docx")
OUT_MD = os.path.join(REPO, "docs/kerdesek-margonak-2026-12.md")
TITLE = "Kérdések a weboldalhoz (Csodabogár Fejlesztő Műhely)"
DATE = "2026. december 7."

ANSWER_FILL = "FFF6D5"   # világos sárga: ide kell írni
HEAD_FILL = "D6E9F8"     # égkék fejléc
NAVY = RGBColor(0x1F, 0x3A, 0x5F)
GREY = RGBColor(0x55, 0x55, 0x55)

os.makedirs(THUMBS, exist_ok=True)
os.makedirs(os.path.dirname(OUT_DOCX), exist_ok=True)


def thumb(path):
    """Kis JPEG bélyegkép (500 px széles), EXIF-forgatással."""
    name = os.path.splitext(os.path.basename(path))[0] + ".jpg"
    out = os.path.join(THUMBS, name)
    if not os.path.exists(out):
        im = Image.open(path)
        im = ImageOps.exif_transpose(im).convert("RGB")
        im.thumbnail((500, 700))
        im.save(out, "JPEG", quality=82)
    return out


# ---------- docx segédek ----------
def shade(cell, fill):
    tcPr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:val"), "clear")
    shd.set(qn("w:color"), "auto")
    shd.set(qn("w:fill"), fill)
    tcPr.append(shd)


def set_repeat_header(row):
    trPr = row._tr.get_or_add_trPr()
    el = OxmlElement("w:tblHeader")
    el.set(qn("w:val"), "true")
    trPr.append(el)


def cant_split(row):
    trPr = row._tr.get_or_add_trPr()
    el = OxmlElement("w:cantSplit")
    el.set(qn("w:val"), "true")
    trPr.append(el)


def min_height(row, cm):
    trPr = row._tr.get_or_add_trPr()
    el = OxmlElement("w:trHeight")
    el.set(qn("w:val"), str(int(cm * 567)))
    el.set(qn("w:hRule"), "atLeast")
    trPr.append(el)


def fixed_layout(table, widths):
    tbl = table._tbl
    tblPr = tbl.tblPr
    layout = OxmlElement("w:tblLayout")
    layout.set(qn("w:type"), "fixed")
    tblPr.append(layout)
    table.autofit = False
    for row in table.rows:
        for i, w in enumerate(widths):
            row.cells[i].width = Cm(w)
    for i, w in enumerate(widths):
        table.columns[i].width = Cm(w)


def cell_text(cell, text, bold=False, italic=False, color=None, size=None, first=True):
    """Szöveg a cellába; \n új bekezdést kezd."""
    parts = text.split("\n")
    for k, part in enumerate(parts):
        if first and k == 0:
            p = cell.paragraphs[0]
        else:
            p = cell.add_paragraph()
        p.paragraph_format.space_after = Pt(3)
        r = p.add_run(part)
        r.bold = bold
        r.italic = italic
        if color:
            r.font.color.rgb = color
        if size:
            r.font.size = Pt(size)
    return cell


def add_field(par, instr):
    r = par.add_run()
    f1 = OxmlElement("w:fldChar"); f1.set(qn("w:fldCharType"), "begin")
    it = OxmlElement("w:instrText"); it.set(qn("xml:space"), "preserve"); it.text = instr
    f2 = OxmlElement("w:fldChar"); f2.set(qn("w:fldCharType"), "separate")
    t = OxmlElement("w:t"); t.text = "1"
    f3 = OxmlElement("w:fldChar"); f3.set(qn("w:fldCharType"), "end")
    for el in (f1, it, f2, t, f3):
        r._r.append(el)
    return r


def header_row(table, labels):
    row = table.rows[0]
    set_repeat_header(row)
    for i, lab in enumerate(labels):
        c = row.cells[i]
        shade(c, HEAD_FILL)
        cell_text(c, lab, bold=True, color=NAVY)


def answer_cell(cell):
    shade(cell, ANSWER_FILL)


# ---------- dokumentum ----------
doc = Document()
sec = doc.sections[0]
sec.page_width, sec.page_height = Cm(21), Cm(29.7)
sec.orientation = WD_ORIENT.PORTRAIT
sec.left_margin = sec.right_margin = Cm(2)
sec.top_margin = Cm(1.8)
sec.bottom_margin = Cm(1.8)

st = doc.styles["Normal"]
st.font.name = "Calibri"
st.font.size = Pt(11)
st.element.rPr.rFonts.set(qn("w:eastAsia"), "Calibri")
st.paragraph_format.space_after = Pt(4)
for hn, size in (("Heading 1", 16), ("Heading 2", 13), ("Title", 20)):
    hs = doc.styles[hn]
    hs.font.name = "Calibri"
    hs.font.size = Pt(size)
    hs.font.color.rgb = NAVY
    hs.font.bold = True
    rpr = hs.element.get_or_add_rPr()
    rf = rpr.find(qn("w:rFonts"))
    if rf is None:
        rf = OxmlElement("w:rFonts"); rpr.append(rf)
    for a in ("w:ascii", "w:hAnsi", "w:eastAsia", "w:cs"):
        rf.set(qn(a), "Calibri")
    for a in ("w:asciiTheme", "w:hAnsiTheme", "w:eastAsiaTheme", "w:cstheme"):
        if rf.get(qn(a)) is not None:
            del rf.attrib[qn(a)]
doc.styles["Heading 1"].paragraph_format.space_before = Pt(18)
doc.styles["Heading 1"].paragraph_format.space_after = Pt(6)
doc.styles["Heading 1"].paragraph_format.keep_with_next = True
doc.styles["Heading 2"].paragraph_format.keep_with_next = True

# fejléc, lábléc
hp = sec.header.paragraphs[0]
hr = hp.add_run(f"{TITLE} · {DATE}")
hr.font.size = Pt(9); hr.font.color.rgb = GREY
fp = sec.footer.paragraphs[0]
fp.alignment = WD_ALIGN_PARAGRAPH.CENTER
for txt, fld in (("", "PAGE"), (" / ", "NUMPAGES")):
    if txt:
        r = fp.add_run(txt); r.font.size = Pt(9)
    add_field(fp, fld).font.size = Pt(9)

# cím
t = doc.add_paragraph(style="Title")
t.add_run(TITLE)
d = doc.add_paragraph()
dr = d.add_run(DATE); dr.font.color.rgb = GREY

INTRO = [
    "Szia!",
    "Ebben a dokumentumban összegyűjtöttük az összes kérdést, amire a weboldalhoz tőled kell válasz. "
    "A legfontosabbak az elején vannak, utána oldalanként jönnek a többiek.",
    "A táblázatokban a sárgás hátterű „Válasz” oszlopba írj. Ha jó, ami ott áll, elég annyi: „jó”. "
    "Ami nem releváns, oda írd: „nem kell”. Ha valamit nem tudsz, nyugodtan hagyd üresen.",
    "Képeket külön e-mailben is küldhetsz. Ha kész vagy, mentsd el, és küldd vissza nekem ezt a fájlt.",
]
for line in INTRO:
    doc.add_paragraph(line)

W4 = [1.9, 5.0, 5.0, 5.1]   # Sorszám | Hol | Kérdés | Válasz  (17 cm)
LABELS = ["Sorszám", "Hol az oldalon", "Kérdés", "Válasz"]

md = []
md.append(f"# {TITLE}, {DATE}")
md.append("")
md.append("> Ez a Margónak küldött kérdőív (`_margonak/kerdesek-margonak-2026-12.docx`) szövege, ugyanazokkal a sorszámokkal, a forrásfájlokkal.")
md.append("> A visszaérkező válaszokat a sorszám alapján kell beépíteni a megadott forrásfájlba (utána build, tesztek).")
md.append("> Ha egy sor válasza beépült, a sorszám elé írd: „[KÉSZ]”.")
md.append("")

total = 0
counts = {}


def md_cell(s):
    return s.replace("|", "/").replace("\n", "<br>")


for s in SECTIONS:
    doc.add_heading(s["title"], level=1)
    md.append(f"## {s['title']}")
    md.append("")
    if s.get("intro"):
        doc.add_paragraph(s["intro"])
        md.append(s["intro"]); md.append("")
    if s.get("note"):
        p = doc.add_paragraph(); r = p.add_run(s["note"]); r.italic = True
        md.append(f"*{s['note']}*"); md.append("")
    if not s["rows"]:
        continue
    table = doc.add_table(rows=1, cols=4)
    table.style = "Table Grid"
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    header_row(table, LABELS)
    md.append("| Sorszám | Hol az oldalon | Kérdés | Válasz |")
    md.append("|---|---|---|---|")
    for i, row in enumerate(s["rows"], 1):
        rid = f"{s['prefix']}-{i}"
        total += 1
        counts[s["prefix"]] = counts.get(s["prefix"], 0) + 1
        tr = table.add_row()
        cant_split(tr)
        c0, c1, c2, c3 = tr.cells
        cell_text(c0, rid, bold=True, color=NAVY)
        cell_text(c1, row["place"])
        if row.get("img"):
            fn, _ = row["img"]
            p = c1.add_paragraph()
            p.add_run().add_picture(thumb(os.path.join(ORIG, fn)), width=Cm(3.2))
        if row.get("quote"):
            cell_text(c1, row.get("qlabel", "Most ez áll: ") + "„" + row["quote"] + "”", italic=True, color=GREY, size=10, first=False)
        if row["q"] == "special_hero":
            c1 = c1.merge(c2)
            c2 = c1
            cell_text(c2, "Melyik szöveg legyen itt?", bold=True, first=False)
            cell_text(c2, "A) A mostani, a te szöveged:", bold=True, first=False)
            cell_text(c2, "„" + HERO_A + "”", italic=True, size=10, first=False)
            cell_text(c2, "B) Rövidebb javaslat:", bold=True, first=False)
            cell_text(c2, "„" + HERO_B + "”", italic=True, size=10, first=False)
            cell_text(c2, "Miért javasoljuk a rövidebbet: a látogató az oldal tetején csak pár másodpercig olvas. "
                          "A teljes felsorolás lejjebb, a programoknál megmarad.", first=False)
            cell_text(c2, "Írd be: A, B, vagy a saját szövegedet.", bold=True, first=False)
            q_md = (f"Melyik szöveg legyen itt?<br>**A)** a mostani: „{HERO_A}”<br>**B)** rövidebb javaslat: „{HERO_B}”"
                    "<br>Indoklás: a látogató az oldal tetején csak pár másodpercig olvas, a teljes felsorolás lejjebb, a programoknál megmarad."
                    "<br>A, B, vagy saját szöveg?")
            # ennél a sornál a kérdés-cella hosszú, ne kösse egy oldalra
            trPr = tr._tr.get_or_add_trPr()
            for el in trPr.findall(qn("w:cantSplit")):
                trPr.remove(el)
        else:
            cell_text(c2, row["q"])
            q_md = md_cell(row["q"])
        answer_cell(c3)
        min_height(tr, 1.6)
        hol_md = md_cell(row["place"])
        if row.get("foto"):
            hol_md += f"<br>Kép: `_foto-eredeti/{row['foto']}`"
        if row.get("quote"):
            hol_md += "<br>" + row.get("qlabel", "Most ez áll: ") + f"„{md_cell(row['quote'])}”"
        hol_md += "<br>(forrás: " + ", ".join(f"`{x}`" for x in row["src"]) + ")"
        md.append(f"| {rid} | {hol_md} | {q_md} |  |")
    fixed_layout(table, W4)
    md.append("")

# ---------- Fotók ----------
doc.add_heading("Fotók", level=1)
md.append("## Fotók"); md.append("")

# (a) engedély
doc.add_heading("a) Képek, amelyekhez szülői engedély kellene", level=2)
doc.add_paragraph(FOTO_INTRO)
md.append("### a) Képek, amelyekhez szülői engedély kellene"); md.append("")
md.append(FOTO_INTRO + f" Kérdés minden képnél: „{FE_Q}”"); md.append("")
md.append("| Sorszám | Kép (eredeti fájl) | Mi van rajta | Válasz |")
md.append("|---|---|---|---|")
table = doc.add_table(rows=1, cols=4)
table.style = "Table Grid"; table.alignment = WD_TABLE_ALIGNMENT.CENTER
header_row(table, ["Sorszám", "Kép", "Mi van rajta, és a kérdés", "Válasz"])
for i, (fn, desc) in enumerate(FE, 1):
    rid = f"FE-{i}"; total += 1; counts["FE"] = counts.get("FE", 0) + 1
    tr = table.add_row(); cant_split(tr)
    c0, c1, c2, c3 = tr.cells
    cell_text(c0, rid, bold=True, color=NAVY)
    c1.paragraphs[0].add_run().add_picture(thumb(os.path.join(ORIG, fn)), width=Cm(4))
    cell_text(c2, desc)
    cell_text(c2, FE_Q, bold=True, first=False)
    answer_cell(c3)
    md.append(f"| {rid} | `_foto-eredeti/{fn}` | {md_cell(desc)} |  |")
fixed_layout(table, [1.9, 4.5, 5.3, 5.3])
md.append("")

# (b) nem használható
doc.add_heading("b) Amit nem tudunk használni, és miért", level=2)
doc.add_paragraph(FN_INTRO)
md.append("### b) Amit nem tudunk használni, és miért"); md.append(""); md.append(FN_INTRO); md.append("")
md.append("| Sorszám | Kép (eredeti fájl) | Miért nem / kérdés | Válasz |")
md.append("|---|---|---|---|")
table = doc.add_table(rows=1, cols=4)
table.style = "Table Grid"; table.alignment = WD_TABLE_ALIGNMENT.CENTER
header_row(table, ["Sorszám", "Kép", "Miért nem, és a kérdés", "Válasz"])
for i, it in enumerate(FN, 1):
    rid = f"FN-{i}"; total += 1; counts["FN"] = counts.get("FN", 0) + 1
    tr = table.add_row(); cant_split(tr)
    c0, c1, c2, c3 = tr.cells
    cell_text(c0, rid, bold=True, color=NAVY)
    c1.paragraphs[0].add_run().add_picture(thumb(os.path.join(ORIG, it["file"])), width=Cm(4))
    cell_text(c2, it["desc"])
    cell_text(c2, it["q"], bold=True, first=False)
    answer_cell(c3)
    md.append(f"| {rid} | `_foto-eredeti/{it['file']}` | {md_cell(it['desc'])}<br>**{md_cell(it['q'])}** |  |")
fixed_layout(table, [1.9, 4.5, 5.3, 5.3])
md.append("")
doc.add_paragraph("Ezeket sem tesszük ki (itt nem kell válaszolnod):")
md.append("Ezeket sem tesszük ki (nincs kérdés):"); md.append("")
for line in FN_TOVABBI:
    doc.add_paragraph(line, style="List Bullet")
    md.append(f"- {line}")
md.append("")

# (c) két meglévő kép
doc.add_heading("c) Két kérdés a már kint lévő képekről", level=2)
md.append("### c) Két kérdés a már kint lévő képekről"); md.append("")
md.append("| Sorszám | Kép | Kérdés | Válasz |"); md.append("|---|---|---|---|")
table = doc.add_table(rows=1, cols=4)
table.style = "Table Grid"; table.alignment = WD_TABLE_ALIGNMENT.CENTER
header_row(table, ["Sorszám", "Kép", "Kérdés", "Válasz"])
for i, it in enumerate(FM, 1):
    rid = f"FM-{i}"; total += 1; counts["FM"] = counts.get("FM", 0) + 1
    tr = table.add_row(); cant_split(tr)
    c0, c1, c2, c3 = tr.cells
    cell_text(c0, rid, bold=True, color=NAVY)
    c1.paragraphs[0].add_run().add_picture(thumb(os.path.join(WEBP, it["file"])), width=Cm(4))
    cell_text(c2, it["desc"])
    cell_text(c2, it["q"], bold=True, first=False)
    answer_cell(c3)
    md.append(f"| {rid} | `public/assets/img/foto/{it['file']}` | {md_cell(it['desc'])}<br>**{md_cell(it['q'])}** |  |")
fixed_layout(table, [1.9, 4.5, 5.3, 5.3])
md.append("")

# (d) kért képek
doc.add_heading("d) Milyen képeket kérünk még", level=2)
doc.add_paragraph(FK_INTRO)
md.append("### d) Milyen képeket kérünk még"); md.append(""); md.append(FK_INTRO); md.append("")
md.append("| Sorszám | Hová kerülne | Milyen képet kérünk | Válasz |"); md.append("|---|---|---|---|")
table = doc.add_table(rows=1, cols=4)
table.style = "Table Grid"; table.alignment = WD_TABLE_ALIGNMENT.CENTER
header_row(table, ["Sorszám", "Hová kerülne", "Milyen képet kérünk", "Válasz"])
for i, (hova, mit) in enumerate(FK, 1):
    rid = f"FK-{i}"; total += 1; counts["FK"] = counts.get("FK", 0) + 1
    tr = table.add_row(); cant_split(tr)
    c0, c1, c2, c3 = tr.cells
    cell_text(c0, rid, bold=True, color=NAVY)
    cell_text(c1, hova)
    cell_text(c2, mit)
    answer_cell(c3)
    min_height(tr, 1.0)
    md.append(f"| {rid} | {hova} | {mit} |  |")
fixed_layout(table, [1.9, 4.8, 5.8, 4.5])
md.append("")

# Egyéb megjegyzés
doc.add_heading("Egyéb megjegyzés", level=1)
doc.add_paragraph("Ha bármi mást szeretnél az oldalon megváltoztatni, vagy eszedbe jutott valami, ide írhatod.")
table = doc.add_table(rows=1, cols=1)
table.style = "Table Grid"
answer_cell(table.rows[0].cells[0])
min_height(table.rows[0], 7)
fixed_layout(table, [17])
md.append("## Egyéb megjegyzés"); md.append(""); md.append("(Margó szabad szöveges megjegyzése ide kerül.)"); md.append("")

doc.core_properties.title = TITLE
doc.core_properties.author = "RAYO Marketing"
doc.save(OUT_DOCX)
with open(OUT_MD, "w", encoding="utf-8") as f:
    f.write("\n".join(md) + "\n")
print("összes kérdés:", total, counts)
