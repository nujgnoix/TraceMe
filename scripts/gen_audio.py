# -*- coding: utf-8 -*-
"""用 Edge-TTS 生成全部离线音频：26 字母名 + 10 数字英文 + 3 档庆祝语"""
import asyncio, os, sys
import edge_tts

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(BASE, "audio")
os.makedirs(OUT, exist_ok=True)

VOICE = "en-US-AnaNeural"  # 童声
NUM_WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"]
CHEERS = {"good": "Good!", "great": "Great!", "perfect": "Perfect!"}

ITEMS = []
for ch in "abcdefghijklmnopqrstuvwxyz":
    ITEMS.append(("letter-%s.mp3" % ch, ch.upper(), "-12%"))
for i, w in enumerate(NUM_WORDS):
    ITEMS.append(("num-%d.mp3" % i, w, "-12%"))
for k, w in CHEERS.items():
    ITEMS.append(("cheer-%s.mp3" % k, w, "+0%"))

async def gen(fn, text, rate, tries=4):
    dest = os.path.join(OUT, fn)
    if os.path.exists(dest) and os.path.getsize(dest) > 1000:
        print("skip", fn); return True
    for i in range(tries):
        try:
            c = edge_tts.Communicate(text, VOICE, rate=rate)
            await c.save(dest)
            if os.path.getsize(dest) > 1000:
                print("ok  ", fn, os.path.getsize(dest)); return True
        except Exception as e:
            print("retry", fn, type(e).__name__, str(e)[:120])
            await asyncio.sleep(1.5)
    print("FAIL", fn); return False

async def main():
    fails = []
    for fn, text, rate in ITEMS:
        if not await gen(fn, text, rate):
            fails.append(fn)
    print("TOTAL", len(ITEMS), "FAIL", len(fails), fails)

asyncio.run(main())
