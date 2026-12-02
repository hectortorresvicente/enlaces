from pathlib import Path
import re, sys
ROOT=Path(__file__).resolve().parents[1]
html=(ROOT/'index.html').read_text(encoding='utf-8')
css=(ROOT/'assets/css/styles.css').read_text(encoding='utf-8')
config=(ROOT/'assets/js/enlaces.js').read_text(encoding='utf-8')
assert '<style>' not in html and 'assets/css/styles.css' in html
assert '<script type="module" src="assets/js/main.js"></script>' in html
assert 'Porfolio_HTV/' in config and 'hectortorresvicente.github.io/enlaces/' in config
assert 'Conectemos' not in html and 'Gestión de proyectos IT' not in html
for m in re.findall(r'(?:src|href)="(assets/[^"]+)"',html):
    assert (ROOT/m).is_file(),m
print('Pruebas estáticas completadas correctamente')
