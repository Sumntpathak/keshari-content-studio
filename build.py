#!/usr/bin/env python3
"""comedy/ के CSS + JS को index.html में इंजेक्ट करता है (बार-बार चलाना सुरक्षित है)."""
import re, pathlib
root = pathlib.Path(__file__).parent
html = (root / 'index.html').read_text(encoding='utf8')
css = (root / 'comedy/comedy.css').read_text(encoding='utf8')
js = (root / 'comedy/comedy-content.js').read_text(encoding='utf8') + '\n' + (root / 'comedy/comedy-art.js').read_text(encoding='utf8') + '\n' + (root / 'comedy/comedy-engine.js').read_text(encoding='utf8')

def inject(html, start, end, body, anchor):
    block = f'{start}\n{body}\n{end}'
    pat = re.compile(re.escape(start) + r'.*?' + re.escape(end), re.S)
    if pat.search(html):
        return pat.sub(lambda m: block, html, count=1)
    assert html.count(anchor) == 1, f'anchor not unique: {anchor!r}'
    return html.replace(anchor, block + '\n' + anchor)

html = inject(html, '/*COMEDY_CSS_START*/', '/*COMEDY_CSS_END*/', css, '</style>\n</head>')
html = inject(html, '/*COMEDY_JS_START*/', '/*COMEDY_JS_END*/', js, '/* Boot Initialization */')
if 'cmInit();' not in html:
    old = '  renderAll();\n  setupEvents();\n})();'
    assert html.count(old) == 1
    html = html.replace(old, '  renderAll();\n  setupEvents();\n  cmInit();\n})();')
(root / 'index.html').write_text(html, encoding='utf8')
print('ok', len(html))
