import math

RED = '#DA2128'
DARK = '#1A1A1A'
WHITE = '#FFFFFF'
GREY = '#6B6B70'
ASPHALT = '#636363'
MARK = '#DCDCDC'

HY = 'Noto Sans Armenian, SF Armenian, Helvetica, sans-serif'
LAT = 'Helvetica Neue, Helvetica, Arial, sans-serif'

HEAD = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" '
        'width="{w}" height="{h}">')


def octagon(r, cx=120.0, cy=120.0):
    pts = []
    for i in range(8):
        a = math.radians(22.5 + 45 * i)
        pts.append(f'{cx + r * math.cos(a):.2f},{cy + r * math.sin(a):.2f}')
    return ' '.join(pts)


def stop_sign():
    return (HEAD.format(w=240, h=240)
            + f'<polygon points="{octagon(118)}" fill="{WHITE}"/>'
            + f'<polygon points="{octagon(112)}" fill="{RED}"/>'
            + f'<polygon points="{octagon(96)}" fill="none" stroke="{WHITE}" stroke-width="7"/>'
            + f'<text x="120" y="112" text-anchor="middle" fill="{WHITE}" font-family="{HY}"'
              f' font-weight="bold" font-size="54">ԿԱՆԳ</text>'
            + f'<text x="120" y="170" text-anchor="middle" fill="{WHITE}" font-family="{LAT}"'
              f' font-weight="bold" font-size="46" letter-spacing="1">STOP</text>'
            + '</svg>')


# запрещающие знаки с надписью: красное кольцо, две подписи и чёрная полоса между ними
def ring_sign(top, bottom, bar_y, top_size, bottom_size, top_font, bottom_font):
    lines = []
    lines.append(HEAD.format(w=240, h=240))
    lines.append(f'<circle cx="120" cy="120" r="118" fill="{WHITE}" stroke="{GREY}" stroke-width="2"/>')
    lines.append(f'<circle cx="120" cy="120" r="104" fill="{WHITE}" stroke="{RED}" stroke-width="21"/>')
    for i, (text, size, font, y) in enumerate(top):
        lines.append(f'<text x="120" y="{y}" text-anchor="middle" fill="{DARK}" font-family="{font}"'
                     f' font-weight="bold" font-size="{size}">{text}</text>')
    lines.append(f'<rect x="42" y="{bar_y}" width="156" height="15" fill="{DARK}"/>')
    for text, size, font, y in bottom:
        lines.append(f'<text x="120" y="{y}" text-anchor="middle" fill="{DARK}" font-family="{font}"'
                     f' font-weight="bold" font-size="{size}">{text}</text>')
    lines.append('</svg>')
    return ''.join(lines)


def stop_marking():
    return (HEAD.format(w=300, h=152)
            + f'<rect width="300" height="152" fill="{ASPHALT}"/>'
            + f'<text x="150" y="107" text-anchor="middle" fill="{MARK}" font-family="{LAT}"'
              f' font-weight="bold" font-size="68" letter-spacing="2">STOP</text>'
            + '</svg>')


open('2.5.svg', 'w').write(stop_sign())
open('3.17.1.svg', 'w').write(ring_sign(
    [('ՄԱՔՍԱՅԻՆ', 28, HY, 99), ('ԿԵՏ', 28, HY, 128)], [('CUSTOMS', 28, LAT, 178)],
    140, 0, 0, HY, LAT))
open('3.17.2.svg', 'w').write(ring_sign(
    [('ՎՏԱՆԳ', 38, HY, 113)], [('DANGER', 32, LAT, 172)],
    124, 0, 0, HY, LAT))
open('3.17.3.svg', 'w').write(ring_sign(
    [('STOP', 40, LAT, 111)], [('ՀՍԿԻՉ', 29, HY, 163), ('ԿԵՏ', 29, HY, 192)],
    122, 0, 0, LAT, HY))
open('1.21.svg', 'w').write(stop_marking())
