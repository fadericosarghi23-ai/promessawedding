#!/usr/bin/env bash
# Estrae palette / font / spacing REALI da promessawedding.it
# Richiede: curl, grep, python3 (con Pillow per il campionamento colori dal logo)
set -euo pipefail

BASE="https://www.promessawedding.it"
OUT="promessa_audit"
mkdir -p "$OUT" && cd "$OUT"

echo "== Scarico la home =="
curl -s "$BASE/" -o index.html

echo "== CSS/JS referenziati =="
grep -Eo '(href|src)="[^"]+\.(css|js)"' index.html | sed -E 's/.*="//; s/"$//' | sort -u | tee assets.txt

echo "== Google Fonts =="
grep -Eo 'fonts\.googleapis\.com[^"]+' index.html | sort -u || echo "(nessun Google Fonts inline)"

echo "== Scarico i CSS trovati =="
while read -r a; do
  case "$a" in
    *.css)
      url="$a"; [[ "$a" == /* ]] && url="$BASE$a"; [[ "$a" != http* && "$a" != /* ]] && url="$BASE/$a"
      fn="$(echo "$a" | tr '/?&=' '____')"
      curl -s "$url" -o "$fn" && echo "  ok $fn"
      ;;
  esac
done < assets.txt

shopt -s nullglob
CSS=( *.css )
if [ ${#CSS[@]} -eq 0 ]; then echo "!! Nessun CSS scaricato: controlla assets.txt"; fi

echo; echo "### COLORI (per frequenza)"
grep -Eohi '#[0-9a-f]{3,8}\b' "${CSS[@]}" 2>/dev/null | tr 'A-F' 'a-f' | sort | uniq -c | sort -rn || true
grep -Eohi 'rgba?\([^)]+\)' "${CSS[@]}" 2>/dev/null | sort | uniq -c | sort -rn || true

echo; echo "### FONT"
grep -Eohi 'font-(family|size|weight):[^;}]+' "${CSS[@]}" 2>/dev/null | sort | uniq -c | sort -rn || true
grep -Eohi 'line-height:[^;}]+' "${CSS[@]}" 2>/dev/null | sort | uniq -c | sort -rn || true

echo; echo "### SPACING / LAYOUT"
grep -Eohi '(max-width|padding|margin):[^;}]+' "${CSS[@]}" 2>/dev/null | sort | uniq -c | sort -rn | head -40 || true
grep -Eo '@media[^{]+' "${CSS[@]}" 2>/dev/null | sort | uniq -c || true

echo; echo "### COMPONENTI"
grep -Eohi 'border-radius:[^;}]+' "${CSS[@]}" 2>/dev/null | sort | uniq -c | sort -rn || true
grep -Ei '\.btn' "${CSS[@]}" 2>/dev/null | head -20 || true

echo; echo "### MOTION"
grep -Eohi 'transition:[^;}]+' "${CSS[@]}" 2>/dev/null | sort | uniq -c | sort -rn || true
grep -Eo '@keyframes [^ {]+' "${CSS[@]}" 2>/dev/null | sort -u || true
grep -Eio 'wow|aos|animate|parallax|lazy' index.html | sort | uniq -c || true

echo; echo "### PALETTE DAL LOGO (colori brand reali)"
curl -s "$BASE/LOGO.png" -o LOGO.png || true
python3 - <<'PY' || echo "(Pillow non disponibile: pip install pillow, poi rilancia solo questo blocco)"
from PIL import Image
from collections import Counter
im = Image.open("LOGO.png").convert("RGBA")
px = [p[:3] for p in im.getdata() if p[3] > 200]
for (r,g,b),n in Counter(px).most_common(8):
    print(f"#{r:02x}{g:02x}{b:02x}  ({n})")
PY

echo; echo "== Fatto. Usa questi valori per compilare i design token (niente valori inventati). =="
