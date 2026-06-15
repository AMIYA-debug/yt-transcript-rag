from youtube_transcript_api import YouTubeTranscriptApi , TranscriptsDisabled , NoTranscriptFound
from urllib.parse import urlparse, parse_qs

def get_video_id(url):
    parsed = urlparse(url)
    if parsed.hostname == "youtu.be":
        return parsed.path[1:]
    if parsed.hostname in (
        "www.youtube.com",
        "youtube.com",
        "m.youtube.com"
    ):
        return parse_qs(parsed.query).get("v",[None])[0]
    return None
def transcript_lst(video_id: str):
    transcript = None
    try:
        yt_api = YouTubeTranscriptApi()
        transcript = yt_api.fetch(video_id=video_id , languages=["en"])

    except TranscriptsDisabled:
        raise ValueError("Transcripts are disabled for this video")
    except NoTranscriptFound:
        raise ValueError("Transcripts not found for this video")
    return transcript

def transcript_to_text(transcript_list: list):
    transcript = " ".join(chunk.text for chunk in transcript_list)
    return transcript
      
