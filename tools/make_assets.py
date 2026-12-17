#!/usr/bin/env python3
"""Generate assets/print.png and assets/demo.gif with PIL.

Reflects the real UI: dark premium dashboard, pink neon, health gauge
hero + bottleneck list + meeting cards. Deterministic, fictional data
matching src/demo.ts (average health 49, 21 bottlenecks).
"""
import math
import os

from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.join(os.path.dirname(__file__), "..")
ASSETS = os.path.join(ROOT, "assets")

BG = (23, 7, 16)
PANEL = (58, 18, 40)
PANEL2 = (84, 24, 56)
LINE = (91, 33, 66)
PINK = (244, 114, 182)
PINK2 = (236, 72, 153)
ROSE = (251, 113, 133)
TEXT = (253, 242, 248)
MUTED = (216, 167, 192)
YELLOW = (250, 204, 21)
RED = (248, 113, 113)

MEETINGS = [
    ("Daily standup", 90, "15min x6"),
    ("Weekly status marathon", 0, "90min x14"),
    ("Product planning", 76, "60min x7"),
    ("All-hands broadcast", 16, "60min x48"),
    ("Design critique", 95, "45min x5"),
    ("Legacy committee", 0, "120min x11"),
    ("Sales pipeline review", 46, "50min x9"),
    ("Quick unblock pair", 72, "25min x3"),
]
BOTTLENECKS = [
    ("Too long", "Weekly status marathon", RED),
    ("No decision", "Legacy committee", RED),
    ("Too many people", "All-hands broadcast", YELLOW),
    ("No agenda", "Legacy committee", YELLOW),
    ("Late starts", "Weekly status marathon", PINK),
]


def font(size, bold=False):
    names = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
    ]
    for n in names:
        if os.path.exists(n):
            return ImageFont.truetype(n, size)
    return ImageFont.load_default()


def rounded(d, box, radius, fill, outline=None, width=1):
    d.rounded_rectangle(box, radius=radius, fill=fill, outline=outline, width=width)


def draw_dashboard(progress=1.0, reveal=8):
    """progress: gauge fill 0..1 of the 49 average; reveal: cards shown."""
    W, H = 1200, 760
    img = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(img, "RGBA")
    # neon glows
    for cx, cy, r, col in [(1080, -60, 420, (74, 16, 48, 120)), (-80, 300, 340, (51, 16, 42, 110))]:
        d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=col)
    # header: clock mark
    d.ellipse([36, 30, 108, 102], outline=PINK, width=5)
    d.line([72, 66, 72, 42], fill=TEXT, width=5)
    d.line([72, 66, 90, 78], fill=ROSE, width=5)
    d.text((128, 34), "ARA 1281", font=font(38, True), fill=PINK)
    d.text((330, 34), "· Meeting Consultant", font=font(38, True), fill=TEXT)
    d.text((130, 82), "Diagnoses bottlenecks: too long, too many people, no agenda, no decision.",
           font=font(19), fill=MUTED)
    # language pills
    for i, lang in enumerate(["EN", "PT", "ES"]):
        x = 1010 + i * 58
        rounded(d, [x, 36, x + 50, 72], 18, PINK2 if i == 0 else PANEL, LINE)
        d.text((x + 25, 54), lang, font=font(17, True),
               fill=(43, 10, 28) if i == 0 else MUTED, anchor="mm")
    # hero gauge card
    rounded(d, [36, 126, 700, 392], 24, PANEL, LINE, 2)
    d.text((60, 144), "Health of your meeting diet", font=font(24, True), fill=TEXT)
    cx, cy, r = 176, 282, 84
    d.arc([cx - r, cy - r, cx + r, cy + r], 0, 360, fill=(59, 18, 38), width=18)
    sweep = 360 * 0.49 * progress
    if sweep > 1:
        d.arc([cx - r, cy - r, cx + r, cy + r], -90, -90 + sweep, fill=PINK2, width=18)
    d.text((cx, cy - 8), str(round(49 * progress)), font=font(56, True), fill=PINK, anchor="mm")
    d.text((cx, cy + 38), "average health", font=font(16), fill=MUTED, anchor="mm")
    stats = [("24,991", "cost / month"), ("16,270 (65%)", "potential savings"),
             ("21", "bottlenecks found"), ("361", "person-hours / month")]
    for i, (v, k) in enumerate(stats):
        x = 300 + (i % 2) * 196
        y = 196 + (i // 2) * 92
        rounded(d, [x, y, x + 182, y + 80], 16, (35, 10, 24), LINE)
        d.text((x + 16, y + 12), v, font=font(27, True), fill=PINK)
        d.text((x + 16, y + 48), k, font=font(15), fill=MUTED)
    # bottleneck panel
    rounded(d, [720, 126, 1164, 392], 24, PANEL, LINE, 2)
    d.text((744, 144), "Bottlenecks", font=font(24, True), fill=TEXT)
    for i, (name, meeting, col) in enumerate(BOTTLENECKS):
        y = 190 + i * 40
        rounded(d, [744, y, 1140, y + 32], 10, (35, 10, 24), LINE)
        d.rectangle([744, y, 750, y + 32], fill=col)
        d.text((762, y + 6), name, font=font(17, True), fill=ROSE)
        d.text((1132, y + 7), meeting, font=font(15), fill=MUTED, anchor="ra")
    # meeting cards
    for i, (name, score, meta) in enumerate(MEETINGS[:reveal]):
        col, row = i % 4, i // 4
        x = 36 + col * 288
        y = 416 + row * 162
        rounded(d, [x, y, x + 272, y + 146], 20, PANEL2, LINE, 2)
        label = name if len(name) <= 24 else name[:23] + "…"
        d.text((x + 18, y + 14), label, font=font(18, True), fill=TEXT)
        col_score = PINK if score >= 80 else ROSE if score >= 60 else YELLOW if score >= 40 else RED
        d.text((x + 18, y + 44), str(score), font=font(42, True), fill=col_score)
        d.text((x + 18 + (58 if score >= 10 else 34), y + 66), "score", font=font(15), fill=MUTED)
        rounded(d, [x + 18, y + 100, x + 254, y + 110], 5, (43, 10, 28))
        if score > 0:
            rounded(d, [x + 18, y + 100, x + 18 + int(236 * score / 100 * progress), y + 110], 5, PINK2)
        d.text((x + 18, y + 118), meta, font=font(15), fill=MUTED)
    return img


def main():
    os.makedirs(ASSETS, exist_ok=True)
    print_img = draw_dashboard(1.0, 8)
    print_img.save(os.path.join(ASSETS, "print.png"))
    frames = []
    for step in range(16):
        p = (step + 1) / 16
        eased = 1 - (1 - p) ** 3
        reveal = min(8, 2 + step // 2)
        frames.append(draw_dashboard(eased, reveal).resize((800, 507)))
    frames += [frames[-1]] * 6
    frames[0].save(os.path.join(ASSETS, "demo.gif"), save_all=True,
                   append_images=frames[1:], duration=110, loop=0)
    print("wrote assets/print.png and assets/demo.gif")


if __name__ == "__main__":
    main()
