#!/usr/bin/env python3
"""
Собирает src/data/konspekt.ts из черновиков JSON и добавляет недостающие
якоря <Ref is='N'/> в главы MDX для пунктов, на которые ссылается конспект.

Использование: python3 tools/konspekt/build.py draft1.json draft2.json ...
"""
import glob
import json
import os
import re
import sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
CONTENT = os.path.join(ROOT, 'src', 'content')
OUT = os.path.join(ROOT, 'src', 'data', 'konspekt.ts')


def slugify(title: str) -> str:
    table = str.maketrans('абвгдеёжзийклмнопрстуфхцчшщъыьэюя', 'abvgdeezzijklmnoprstufhccss_y_eua')
    s = title.lower().translate(table)
    s = re.sub(r'[^a-z0-9]+', '-', s).strip('-')
    return s


def ref_to_anchor(label: str):
    """'п. 84' -> '84'; 'гл. 22, п. 4' -> 'ch22-4'; 'гл. 23' -> 'ch23'; иначе None."""
    m = re.fullmatch(r'п\.\s*([0-9]+(?:\.[0-9]+)?)', label)
    if m:
        return m.group(1)
    m = re.fullmatch(r'гл\.\s*22,\s*п\.\s*([0-9]+)', label)
    if m:
        return f'ch22-{m.group(1)}'
    if re.fullmatch(r'гл\.\s*23', label):
        return 'ch23'
    return None


def existing_anchors():
    anchors = set()
    for f in glob.glob(os.path.join(CONTENT, 'post*.mdx')):
        anchors |= set(re.findall(r"<Ref is='([^']+)'/>", open(f).read()))
    return anchors


def add_anchor(num: str) -> bool:
    """Ставит <Ref is='num'/> после 'num. ' в начале строки первой подходящей главы."""
    pat = re.compile(r'^(%s\. )(?!<Ref)' % re.escape(num), re.M)
    for f in sorted(glob.glob(os.path.join(CONTENT, 'post*.mdx'))):
        s = open(f).read()
        if not pat.search(s):
            continue
        s = pat.sub(r"\1<Ref is='%s'/>" % num, s, count=1)
        if 'import Ref from' not in s:
            s = "import Ref from '../components/Reference/Reference';\n\n" + s
        open(f, 'w').write(s)
        return True
    return False


def ts_str(s: str) -> str:
    return "'" + s.replace('\\', '\\\\').replace("'", "\\'") + "'"


def main(paths):
    sections = []
    for p in paths:
        sections += json.load(open(p))

    anchors = existing_anchors()
    added, missing = [], []
    for sec in sections:
        for block in sec['blocks']:
            for item in block['items']:
                ref = item.get('ref')
                if not ref:
                    continue
                label = ref if isinstance(ref, str) else ref['label']
                to = ref_to_anchor(label)
                if to and to not in anchors:
                    if to.startswith('ch') or not add_anchor(to):
                        missing.append(label)
                        to = None
                    else:
                        anchors.add(to)
                        added.append(to)
                item['source'] = {'label': label, 'to': to}

    lines = []
    lines.append("export type KonspektRef = {")
    lines.append("  label: string;")
    lines.append("  /** id якоря <Ref is='...'/> в тексте Правил; без него ссылка не кликабельна */")
    lines.append("  to?: string;")
    lines.append("};")
    lines.append("")
    lines.append("export type KonspektItem = {")
    lines.append("  /** Число или ключевое значение, выносится в отдельную колонку */")
    lines.append("  value?: string;")
    lines.append("  /** Тезис. Поддерживает [[3.24]] для знака и [[m:1.17]] для разметки */")
    lines.append("  text: string;")
    lines.append("  source?: KonspektRef;")
    lines.append("};")
    lines.append("")
    lines.append("export type KonspektBlock = {")
    lines.append("  title: string;")
    lines.append("  items: KonspektItem[];")
    lines.append("};")
    lines.append("")
    lines.append("export type KonspektSection = {")
    lines.append("  id: string;")
    lines.append("  title: string;")
    lines.append("  /** Подзаголовок в шапке раздела: главная мысль одной строкой */")
    lines.append("  note?: string;")
    lines.append("  blocks: KonspektBlock[];")
    lines.append("};")
    lines.append("")
    lines.append("/** Экзаменационный конспект. Собирается скриптом tools/konspekt/build.py из черновиков */")
    lines.append("export const konspekt: KonspektSection[] = [")
    used_ids = set()
    for sec in sections:
        sid = sec.get('id') or slugify(sec['title'])
        base, n = sid, 2
        while sid in used_ids:
            sid = f'{base}-{n}'
            n += 1
        used_ids.add(sid)
        lines.append("  {")
        lines.append(f"    id: {ts_str(sid)},")
        lines.append(f"    title: {ts_str(sec['title'])},")
        if sec.get('note'):
            lines.append(f"    note: {ts_str(sec['note'])},")
        lines.append("    blocks: [")
        for block in sec['blocks']:
            lines.append("      {")
            lines.append(f"        title: {ts_str(block.get('title', ''))},")
            lines.append("        items: [")
            for item in block['items']:
                parts = []
                if item.get('value'):
                    parts.append(f"value: {ts_str(item['value'])}")
                parts.append(f"text: {ts_str(item['text'])}")
                ref = item.get('source')
                if ref:
                    r = f"label: {ts_str(ref['label'])}"
                    if ref.get('to'):
                        r += f", to: {ts_str(ref['to'])}"
                    parts.append("source: { " + r + " }")
                lines.append("          { " + ", ".join(parts) + " },")
            lines.append("        ],")
            lines.append("      },")
        lines.append("    ],")
        lines.append("  },")
    lines.append("];")
    lines.append("")
    open(OUT, 'w').write('\n'.join(lines))

    total = sum(len(b['items']) for s in sections for b in s['blocks'])
    print(f'sections: {len(sections)}, items: {total}')
    print('anchors added:', added)
    print('refs without anchor:', sorted(set(missing)))


if __name__ == '__main__':
    main(sys.argv[1:])
