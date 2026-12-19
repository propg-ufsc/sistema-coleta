"""Monta um index.html por área: modelo.html (código comum) + areas/<area>.js (CONFIG, categorias, exemplo).
Uso (dentro da pasta _fonte): python3 montar.py  -> monta todas as áreas em ../<área>/index.html
"""
import re, pathlib, html

BASE = pathlib.Path(__file__).parent
LOGO = (BASE / 'logo.txt').read_text()  # brasão da UFSC em base64

def montar(area):
    modelo = (BASE / 'modelo.html').read_text(encoding='utf-8')
    bloco = (BASE / 'areas' / f'{area}.js').read_text(encoding='utf-8')
    tit = re.search(r"titulo:\s*'([^']*)'", bloco).group(1)
    comp = re.search(r"complemento:\s*'([^']*)'", bloco)
    titulo = f"{tit} {comp.group(1)}".strip() if comp else tit
    pagina = (modelo.replace('/*__AREA__*/', bloco)
                    .replace('__TITULO__', html.escape(titulo) + ' · PROPG/UFSC')
                    .replace('__LOGO__', LOGO))
    destino = BASE.parent / area / 'index.html'   # repositório: <área>/index.html
    destino.parent.mkdir(parents=True, exist_ok=True)
    destino.write_text(pagina, encoding='utf-8')
    return destino

if __name__ == '__main__':
    for f in sorted((BASE / 'areas').glob('*.js')):
        print('montado:', montar(f.stem))
