import asyncio
import edge_tts
import edge_tts.submaker
import json
import math
import struct
import wave
from pathlib import Path

BASE = Path(__file__).resolve().parent
PUBLIC = BASE / "public"
PUBLIC.mkdir(parents=True, exist_ok=True)

SR = 44100


# ── helpers ──────────────────────────────────────────────────────────
def write_wav(path, samples):
    with wave.open(str(path), "w") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        frames = bytearray()
        for s in samples:
            val = max(-32767, min(32767, int(s * 32767)))
            frames += struct.pack("<h", val)
        wf.writeframes(frames)


def make_muffled_bass_loop(path, duration=24.0, bpm=100, volume=0.55):
    """Muffled club bass loop: low sub drone + soft bass thump on every beat."""
    n = int(SR * duration)
    buf = [0.0] * n

    # continuous muffled sub drone with a slow swell
    for i in range(n):
        t = i / SR
        swell = 0.75 + 0.25 * math.sin(2 * math.pi * 0.22 * t)
        buf[i] += 0.16 * math.sin(2 * math.pi * 50 * t) * swell

    # bass thump on each beat
    beat = 60.0 / bpm
    for b in range(int(duration / beat)):
        start = int(b * beat * SR)
        thump_len = int(0.42 * SR)
        for j in range(thump_len):
            idx = start + j
            if idx >= n:
                break
            t = j / SR
            f = 58 - 16 * math.exp(-t * 12)
            env = math.exp(-t * 9) * (1 - math.exp(-t * 400))
            buf[idx] += 0.85 * math.sin(2 * math.pi * f * t) * env

    peak = max(abs(s) for s in buf) or 1.0
    scale = volume / peak
    # mild saturation via soft clip keeps it feeling "through the wall"
    buf = [max(-0.95, min(0.95, s * scale * 1.35)) for s in buf]
    write_wav(path, buf)


def make_punchy_thump(path, duration=0.18, volume=0.95):
    """Punchy kick-thump SFX: fast pitch sweep 160Hz -> 55Hz with click."""
    n = int(SR * duration)
    samples = []
    phase = 0.0
    for i in range(n):
        t = i / SR
        f = 55 + 105 * math.exp(-t * 22)
        phase += 2 * math.pi * f / SR
        env = math.exp(-t * 10) * (1 - math.exp(-t * 600))
        s = math.sin(phase) * env
        if t < 0.004:
            s += 0.5 * math.sin(2 * math.pi * 1200 * t) * math.exp(-t * 500)
        samples.append(s * volume)
    write_wav(path, samples)


# ── edge-tts voice generation with word timestamps ──────────────────
async def generate_voiceover():
    """Generate voiceover.mp3 + captions.json using edge_tts + SubMaker."""
    text = (
        "In this town, everybody parties. They chase clout. They chase drama. "
        "Me? I lock in. Huss! Huss! Huss! Every burger wrapped is another level up. "
        "Keep dancing. I am building an empire. Huss! Huss! Huss!"
    )
    voice = "en-US-GuyNeural"
    rate = "+12%"

    submaker = edge_tts.submaker.SubMaker()
    communicate = edge_tts.Communicate(text, voice, rate=rate, boundary="WordBoundary")

    audio = bytearray()
    async for chunk in communicate.stream():
        if chunk["type"] == "audio":
            audio += chunk["data"]
        elif chunk["type"] in ("WordBoundary", "SentenceBoundary"):
            submaker.feed(chunk)

    (PUBLIC / "voiceover.mp3").write_bytes(bytes(audio))

    words = parse_srt_to_words(submaker.get_srt())
    with open(PUBLIC / "captions.json", "w") as f:
        json.dump(words, f, indent=2)

    print("Generated voiceover.mp3 + captions.json")
    print(f"Total word captions: {len(words)}")
    if words:
        print(f"Speech ends at {words[-1]['end']} ms")


def parse_srt_to_words(srt_text):
    """Parse SRT cues into word-level caption entries with ms start/end."""
    entries = []
    lines = srt_text.strip().split("\n")

    i = 0
    while i < len(lines):
        line = lines[i].strip()
        if not line:
            i += 1
            continue

        if line.isdigit():
            i += 1
            if i >= len(lines):
                break

            time_line = lines[i].strip()
            if "-->" in time_line:
                start_str, end_str = time_line.split("-->")
                start_ms = parse_srt_time(start_str.strip())
                end_ms = parse_srt_time(end_str.strip())

                i += 1
                if i >= len(lines):
                    break

                text = lines[i].strip()
                if text:
                    words = text.split()
                    if len(words) > 1:
                        per_word = (end_ms - start_ms) / len(words)
                        for j, word in enumerate(words):
                            entries.append(
                                {
                                    "start": start_ms + j * per_word,
                                    "end": start_ms + (j + 1) * per_word,
                                    "word": word,
                                }
                            )
                    else:
                        entries.append({"start": start_ms, "end": end_ms, "word": text})
        i += 1

    return entries


def parse_srt_time(time_str):
    time_part, ms_part = time_str.split(",")
    h, m, s = map(int, time_part.split(":"))
    return ((h * 3600 + m * 60 + s) * 1000) + int(ms_part)


# ── main ────────────────────────────────────────────────────────────
async def main():
    await generate_voiceover()
    make_muffled_bass_loop(PUBLIC / "party.wav", duration=24.0)
    make_punchy_thump(PUBLIC / "huss.wav")

    for f in ["voiceover.mp3", "captions.json", "party.wav", "huss.wav"]:
        path = PUBLIC / f
        if path.exists():
            print(f"  OK: {f} ({path.stat().st_size} bytes)")
        else:
            print(f"  MISSING: {f}")


if __name__ == "__main__":
    asyncio.run(main())