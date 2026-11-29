<h1 align="center">Live Interpreter Call: Multilingual Meetings with a Live AI Interpreter</h1>

<p align="center">
  <a href="README.md">中文</a> | <b>English</b>
</p>

Live Interpreter Call is a video meeting system for many people, with an AI interpreter in the meeting. Each person picks one language and speaks in it. When someone speaks another language, the system uses Gemini Live to translate it into your language right away and **plays the translation as speech**. The translated text also appears as captions on the right.

This is different from a meeting system with captions only: you listen to the translation, so you do not need to read all the time. It works like having a human interpreter next to you. If you want to hear the speaker's own voice, switch to "Original voice". Then the translation appears only in the captions.

## Demo video

Click the picture below to watch the demo video on YouTube (1 min 28 s, with sound). It records a real meeting of four people from Lin's (Chinese) browser, so you hear the Chinese AI interpreter and the speakers' own voices. The step titles at the top show which feature is being shown. The step titles are in Chinese with a short English line on the right.

[![Live Interpreter Call demo video](docs/images/video-cover.png)](https://youtu.be/-ZAvI0E1h-w)

## Main features

| Feature | Description |
|---|---|
| Live AI interpreter | Speech in other languages is translated into your language and played as speech. Each speaker's tile shows a label such as "AI interpreter · English → 中文（繁體）" |
| AI interpreter or original voice | Each person chooses: hear the AI translation, or hear the speaker's own voice and read the captions |
| Translated captions | The right panel lists the translated text in time order, with the speaker's name and the translation direction. You can scroll back |
| No translation for the same language | People who speak the same language hear each other's own voice. The translation model is not called, so there is no cost |
| Only the languages people need | A translation starts only for languages that are in the meeting. When someone leaves or changes language, the system adjusts automatically |
| 16 languages | 中文（繁體）, English, 日本語, 한국어, Español, Français, and more. Each language name is written in that language |
| Colored name circles | When a camera is off, the tile shows the first letter of the name on a colored circle, one color per person, on a light background of the same color. Everyone sees the same colors |
| Page language follows your language | People who pick Chinese see a Chinese page. Everyone else sees an English page. The translations are not affected |
| Public invite address | `start.ps1` opens a public HTTPS address, so people on other computers can join with the invite link |

## Example: a final project meeting of international students

Four people are in an online meeting. Each person speaks their own language:

- **Lin** (林同學) and **Professor Wang** (王老師) speak Chinese.
- **Emily** speaks English.
- **Yuki** speaks Japanese.

Most of the screens below show what Lin sees. Lin picked "中文（繁體）" (Traditional Chinese), so Emily's English and Yuki's Japanese are translated into Chinese for Lin. Professor Wang already speaks Chinese, so Lin hears Professor Wang's own voice.

**① Home page**: Click "建立新會議" (Create a meeting) to start a new meeting.

![Home page](docs/images/demo-01-home.png)

**② Join the meeting**: Type your name and choose "我的語言" (My language). This language has two meanings: you speak in this language, and you hear everyone else translated into it. The "複製邀請連結" (Copy invite link) button copies the meeting link, so you can send it to others.

![Join screen](docs/images/demo-02-prejoin.png)

**③ Waiting for others**: When you are alone, the invite link is shown in the middle of the screen. The green dot at the top left means the AI interpreter is connected.

![Waiting for others](docs/images/demo-03-waiting.png)

**④ Listening to the AI interpreter**: When others join, people with the camera off are shown with a colored name circle. The top left of each tile shows what you hear. Emily's tile says "AI 口譯 · English → 中文（繁體）": you hear the AI's Chinese translation of her English. Professor Wang's tile says "原聲" (original voice), because you speak the same language. Click "字幕" (Captions) at the bottom to show the translated text on the right.

![AI interpreter with captions on the right](docs/images/demo-04-ai-interpreter.png)

**⑤ Switching to the original voice**: Click "聽原聲" (Original voice) at the top right. Every tile now says "原聲". You hear each speaker's own voice, and the translation appears only in the captions on the right. This is useful if you want to hear the speaker's tone, or practice listening to a foreign language.

![Original voice, translation in captions only](docs/images/demo-05-original-voice.png)

**⑥ What Emily sees**: Emily picked English, so her page is in English. Each person's circle has the same color that Lin sees. Lin's and Professor Wang's Chinese and Yuki's Japanese are translated into English for her, and the captions are in English too.

![Emily's English page](docs/images/demo-06-english-view.png)

> These screens come from a real meeting with four simulated people. Their voices were made by speech synthesis (edge-tts), and their cameras were off. The translations and captions are real results from Gemini Live.

## Buttons in the meeting

| Place | Button | What it does |
|---|---|---|
| Top right | AI interpreter / Original voice | Choose to hear the AI translation or the speaker's own voice |
| Top right | My language | You can change your language during the meeting. Your speaking and listening language change together |
| Bottom | Mic, Camera | Both are off when you join. Turn them on when you need them |
| Bottom | Captions | Show or hide the translated captions on the right |
| Bottom | Invite | Copy the meeting link |
| Bottom | Leave | Leave the meeting |

## How it works

The system has two parts:

- **Meeting web page** (`src/`): built with Next.js. It shows the video, buttons, and captions, and it chooses which audio to play for each speaker.
- **Interpreter agent** (`translator/`): a Python program that joins each meeting as an "agent". It sends each person's voice to Gemini Live for translation, and sends the translated speech and captions back to the meeting room.

Both parts connect to [LiveKit](https://livekit.io), an open-source platform for live audio and video. LiveKit carries the voices, video, and captions between people.

```mermaid
flowchart LR
    E(["Emily<br/>English"]) -- speaks --> R["LiveKit meeting room"]
    R --> A
    subgraph A["Interpreter agent translator/"]
        S1["Emily → Chinese<br/>Gemini Live"]
        S2["Emily → Japanese<br/>Gemini Live"]
    end
    S1 -- "Chinese speech + captions" --> L(["Lin, Professor Wang<br/>Chinese"])
    S2 -- "Japanese speech + captions" --> Y(["Yuki<br/>Japanese"])
```

The steps:

1. **Each person's language is stored in the LiveKit participant attribute `lang`.** When someone joins, leaves, or changes language, the agent works out again which translations are needed.
2. **The agent opens one Gemini Live connection for each "speaker → target language" pair.** In the picture above, Emily speaks English, and there are Chinese and Japanese listeners, so there are two connections: English to Chinese, and English to Japanese. When the speaker and the listener use the same language, there is no connection, and the listener hears the original voice.
3. **The results go back to the meeting room.** Each connection sends two things: a translated audio track named `tx:<speaker>:<target language>`, and caption text in a stream named `lk.translation`. Chinese captions are converted to Traditional Chinese with OpenCC.
4. **The web page chooses which audio to play.** With the AI interpreter, it plays the translated audio in your language. With the original voice, it plays the speaker's own audio.

For more details (how many connections are opened, the audio formats, and so on), see [docs/專案說明.md](docs/專案說明.md) (in Chinese and English).

## Install and run

### What you need

| Item | Description |
|---|---|
| A [LiveKit Cloud](https://cloud.livekit.io) account | The free plan works. After you create a project, you get `LIVEKIT_URL`, `LIVEKIT_API_KEY`, and `LIVEKIT_API_SECRET` |
| A [Gemini API key](https://aistudio.google.com/apikey) | The interpreter agent uses it to call Gemini Live |
| Python 3.11 or newer and [uv](https://docs.astral.sh/uv/) | To run the interpreter agent |
| Node.js 20 or newer and [pnpm](https://pnpm.io) | To run the meeting web page |
| [cloudflared](https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/downloads/) (optional) | Lets people on other computers join through a public address. On Windows, install it with `winget install Cloudflare.cloudflared`. No account is needed |

### Steps

**1. Download the project**

```bash
git clone https://github.com/dr-chenglung/live-interpreter-call.git
cd live-interpreter-call
```

**2. Install the packages and create the settings files**

```bash
pnpm run setup
```

This command installs the packages for the web page and the agent, and creates two settings files: `.env.local` and `translator/.env.local`.

**3. Add your keys**

- `.env.local`: add the three LiveKit settings.
- `translator/.env.local`: add the same three LiveKit settings, and `GEMINI_API_KEY`.

**4. Start**

On Windows, run these commands in the top folder of the project:

```powershell
.\start.ps1           # start the agent, the web page and a public address, then open the browser
.\start.ps1 -Local    # use this computer only, with no public address
.\stop.ps1            # stop everything and close all the windows
```

You can also double-click `start.bat` and `stop.bat`.

**Public address**: if cloudflared is installed, `start.ps1` uses a Cloudflare quick tunnel to create an address like `https://xxxx.trycloudflare.com`. The address is shown in the window and copied to the clipboard, and the browser opens with it. Then the invite link in the meeting is the public address, and people on other computers can join with it.

- HTTPS is required: browsers allow the microphone and camera only on `https://` pages or on `localhost`. People who open `http://IP:3000` cannot speak.
- The address is different every time you start, so send the new link each time.
- Anyone with the address can join the meeting and use your LiveKit and Gemini quota. Run `stop.ps1` when you finish.

On other operating systems, one command starts both the web page and the agent:

```bash
pnpm run dev
```

Then open <http://localhost:3000> in your browser, click "Create a meeting", and send the meeting link to others. Before you hear the AI interpreter for the first time, the page may show "Click here to turn on sound". Click it; the browser requires this.

> Use only English letters, numbers, and symbols in the project folder path. If the path has Chinese characters, `pnpm install` on Windows may stop without an error message.

## Settings

| Setting | Default | Where |
|---|---|---|
| Most people in one meeting | 8 | `MAX_PARTICIPANTS` in `src/lib/config.ts` and `src/app/api/token/route.ts` |
| Gemini model | `gemini-3.5-live-translate-preview` | `GEMINI_MODEL` in `translator/src/config.py` |
| How long a translation connection stays open after the speaker turns off the mic | 10 seconds | `SESSION_GRACE_SEC` in `translator/src/config.py` |
| How long to wait after a language change before working out the translations again | 0.25 seconds | `RECONCILE_DEBOUNCE_SEC` in `translator/src/config.py` |
| Languages offered | 16 | `src/lib/languages.ts` |

**About cost**: each "speaker → target language" pair is one Gemini Live connection. The more different languages a meeting has, the more connections are open at the same time. More people who speak the same language do not add connections.

## Tests

The agent's logic that works out which translation connections are needed has tests:

```bash
cd translator
uv run pytest
```

## Folder contents

| Path | Contents |
|---|---|
| `src/app/page.tsx` | Home page: create a meeting |
| `src/app/session/[id]/page.tsx` | Join screen: type your name, pick a language, copy the invite link |
| `src/app/session/[id]/room/` | Meeting screen: video tiles, buttons, the AI interpreter / original voice switch, the captions panel |
| `src/app/session/[id]/room/useTranslationRouting.ts` | Chooses the original or the translated audio for each speaker |
| `src/app/api/token/route.ts` | Creates the LiveKit access token and asks the agent to join the meeting |
| `src/lib/languages.ts` | The 16 languages |
| `src/lib/i18n.ts` | Page text (Chinese and English) |
| `translator/src/agent.py` | Entry point of the interpreter agent |
| `translator/src/router.py` | Decides which translation connections to open, based on the languages in the meeting |
| `translator/src/session.py` | One Gemini Live translation connection (one speaker → one language) |
| `start.ps1`, `stop.ps1` | Start and stop scripts for Windows |
| `docs/專案說明.md` | A more detailed description of the system |
| `docs/images/` | Screens and the video cover used in this README |
| `docs/videos/live-interpreter-demo.mp4` | The demo video file |

## Deploy

- **Interpreter agent**: you can deploy it to LiveKit Cloud Agents. In `translator/`, run `lk agent create --secrets-file .env.local .` the first time, and `lk agent deploy` after that.
- **Meeting web page**: any host that runs Next.js works. The project includes a `Dockerfile`. Set `LIVEKIT_URL`, `LIVEKIT_API_KEY`, and `LIVEKIT_API_SECRET` on the host.

## Technology

- Meeting web page: Next.js 16, React 19, `@livekit/components-react`, `livekit-client`
- Interpreter agent: `livekit-agents`, Gemini Live API (`translationConfig`), OpenCC (Simplified to Traditional Chinese)
- Package managers: pnpm, uv

## License

MIT
