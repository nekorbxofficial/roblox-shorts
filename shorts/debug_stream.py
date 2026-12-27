import asyncio
import edge_tts

async def debug_stream():
    text = "Hello world test"
    voice = "en-US-GuyNeural"
    rate = "+12%"
    
    communicate = edge_tts.Communicate(text, voice, rate=rate)
    
    async for chunk in communicate.stream():
        print(f"Chunk type: {chunk.get('type')}")
        if 'type' in chunk:
            print(f"  Full content: {chunk}")
        if 'type' == 'audio':
            print(f"  Audio size: {len(chunk.get('data', b''))} bytes")
        if 'type' == 'subtitles' or 'type' == 'WordBoundary' or 'type' == 'SentenceBoundary':
            print(f"  Subtitle content: {chunk}")

asyncio.run(debug_stream())