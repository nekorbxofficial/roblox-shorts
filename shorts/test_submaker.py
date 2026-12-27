import asyncio
import edge_tts.submaker

async def test():
    # Test SubMaker
    submaker = edge_tts.submaker.SubMaker()
    print("SubMaker created")
    
    # Simulate feeding some subtitle chunks
    await submaker.feed({
        "type": "subtitles",
        "content": "1\n00:00:01,000 --> 00:00:03,000\nHello world"
    })
    await submaker.feed({
        "type": "subtitles",
        "content": "2\n00:00:03,500 --> 00:00:06,000\nGoodbye world"
    })
    
    # Get SRT
    srt = submaker.get_srt()
    print("SRT output:")
    print(srt)
    
    # Parse SRT to get word timestamps
    lines = srt.split('\n')
    words_with_times = []
    current_time = None
    for line in lines:
        if '-->' in line:
            current_time = line.split('-->')[0].strip()
        elif current_time and line.strip():
            words_with_times.append((current_time, line.strip()))
    
    print("\nParsed word timestamps:")
    for time, text in words_with_times:
        print(f"  {time}: {text}")

if __name__ == "__main__":
    asyncio.run(test())