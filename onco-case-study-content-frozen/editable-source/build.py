"""Produce a new standalone portfolio file in build/ with Python 3.9+."""
from pathlib import Path
import base64
import re

HERE = Path(__file__).resolve().parent
token = re.compile(r'@@(include|image|encoded)\(([a-zA-Z0-9_./-]+)\)@@')

def encode(data):
    return base64.b64encode(data).decode('ascii')

def expand(path, active=()):
    target = (HERE / path).resolve()
    if HERE not in target.parents or target in active:
        raise ValueError('Invalid source reference ' + path)
    def insert(match):
        kind, name = match.groups()
        src = (HERE / name).resolve()
        if HERE not in src.parents:
            raise ValueError('Invalid asset reference ' + name)
        if kind == 'image':
            ext = src.suffix[1:].lower()
            if ext not in ('webp', 'png'):
                raise ValueError('Unsupported image ' + name)
            return 'data:image/' + ext + ';base64,' + encode(src.read_bytes())
        value = expand(name, active + (target,))
        if kind == 'encoded':
            return encode(value.encode('utf-8'))
        return value
    return token.sub(insert, target.read_text(encoding='utf-8'))

if __name__ == '__main__':
    html = expand('ONCO.html.in')
    if '@@include(' in html or '@@image(' in html or '@@encoded(' in html:
        raise ValueError('Unresolved include')
    out = HERE / 'build' / 'ONCO.html'
    out.parent.mkdir(exist_ok=True)
    out.write_bytes(html.encode('utf-8'))
    print('Built', out)
