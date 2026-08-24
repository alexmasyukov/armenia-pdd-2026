GREEN='#0F8E4B'; WHITE='#FFFFFF'; GREY='#B4B4B8'

W,H = 2000.0, 600.0
PAD, RX = 22.0, 30.0
APEX_X, SHOULDER_X = 1978.0, 1620.0
MID_Y = H/2

DOOR = (1145.0, 68.0, 222.0, 466.0)

ARROW_TIP, ARROW_TAIL, ARROW_Y = 962.0, 522.0, 238.0
ARROW_SH, HEAD_LEN, HEAD_H, BARB = 26.0, 168.0, 106.0, 44.0

TEXT_RIGHT, TEXT_BASE, TEXT_SIZE = 968.0, 540.0, 188.0

MAN_X, MAN_Y = 62.0, 106.0


def pentagon():
    return (f'M {PAD},{PAD} L {SHOULDER_X},{PAD} L {APEX_X},{MID_Y} '
            f'L {SHOULDER_X},{H-PAD} L {PAD},{H-PAD} Z')


def arrow():
    back = ARROW_TIP - HEAD_LEN
    notch = back + BARB
    return (f'M {ARROW_TIP},{ARROW_Y} L {back},{ARROW_Y-HEAD_H} L {notch},{ARROW_Y-ARROW_SH} '
            f'L {ARROW_TAIL},{ARROW_Y-ARROW_SH} L {ARROW_TAIL},{ARROW_Y+ARROW_SH} '
            f'L {notch},{ARROW_Y+ARROW_SH} L {back},{ARROW_Y+HEAD_H} Z')


# бегущий человек, лицом вправо; локальный бокс 350x440
def man():
    limb = ('<path d="{d}" fill="none" stroke="{c}" stroke-width="{w}" '
            'stroke-linecap="round" stroke-linejoin="round"/>')
    parts = [
        f'<circle cx="254" cy="36" r="45" fill="{WHITE}"/>',
        limb.format(d='M 226,134 L 164,252', c=WHITE, w=60),
        limb.format(d='M 240,156 L 312,190 L 352,204', c=WHITE, w=38),
        limb.format(d='M 202,152 L 100,140 L 62,172', c=WHITE, w=38),
        limb.format(d='M 174,246 L 226,334 L 262,428', c=WHITE, w=46),
        limb.format(d='M 156,252 L 80,314 L 22,342', c=WHITE, w=46),
        limb.format(d='M 22,342 L 36,304', c=WHITE, w=34),
    ]
    return f'<g transform="translate({MAN_X},{MAN_Y})">' + ''.join(parts) + '</g>'


def label(text, flip):
    x = W - TEXT_RIGHT if flip else TEXT_RIGHT
    anchor = 'start' if flip else 'end'
    return (f'<text x="{x}" y="{TEXT_BASE}" fill="{WHITE}" text-anchor="{anchor}" '
            f'font-family="Helvetica Neue, Helvetica, Arial, sans-serif" '
            f'font-size="{TEXT_SIZE}">{text}<tspan dx="34" '
            f'font-family="Noto Sans Armenian, SF Armenian, Helvetica, sans-serif">մ</tspan></text>')


def svg(distance, flip):
    body = (f'<rect x="3" y="3" width="{W-6}" height="{H-6}" rx="{RX}" '
            f'fill="{WHITE}" stroke="{GREY}" stroke-width="4"/>')
    inner = (f'<path d="{pentagon()}" fill="{GREEN}"/>'
             f'<rect x="{DOOR[0]}" y="{DOOR[1]}" width="{DOOR[2]}" height="{DOOR[3]}" fill="{WHITE}"/>'
             f'<path d="{arrow()}" fill="{WHITE}"/>'
             + man())
    if flip:
        inner = f'<g transform="translate({W},0) scale(-1,1)">{inner}</g>'
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W:.0f} {H:.0f}" '
            f'width="{W:.0f}" height="{H:.0f}">{body}{inner}{label(distance, flip)}</svg>')


open('6.21.1.svg', 'w').write(svg('100', True))
open('6.21.2.svg', 'w').write(svg('150', False))
