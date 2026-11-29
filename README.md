<h1 align="center">Live Interpreter Call：多語即時口譯會議</h1>

<p align="center">
  <b>中文</b> | <a href="README.en.md">English</a>
</p>

Live Interpreter Call 是一個多人視訊會議系統，會議裡有一位 AI 口譯員。每個人選一種自己的語言，用這個語言說話；其他人說外語時，系統會用 Gemini Live 即時翻成你的語言，**直接用語音說給你聽**，同時在右側顯示翻譯字幕。

和只有字幕的會議系統不同，這裡的翻譯是「聽」的：不用一直盯著字幕，就像身邊有一位口譯員。想聽說話者本人的聲音也可以，切換成「聽原聲」，翻譯就只出現在字幕裡。

## 示範影片

點下面的圖片，會到 YouTube 觀看示範影片（1 分 28 秒，有聲音）。影片從林同學（中文）的角度，錄下一場真的四人會議，聽得到 AI 中文口譯和說話者的原聲；畫面上方的步驟說明會標出目前在展示哪個功能。

[![Live Interpreter Call 示範影片](docs/images/video-cover.png)](https://youtu.be/-ZAvI0E1h-w)

## 主要功能

| 功能 | 說明 |
|---|---|
| AI 即時口譯 | 外語發言會即時翻成你的語言，用語音播放。每一位說話者的畫面上會標出「AI 口譯 · English → 中文（繁體）」 |
| 聽 AI 口譯或聽原聲 | 每個人可以自己切換：聽 AI 翻譯後的聲音，或聽本人的原聲、只看翻譯字幕 |
| 翻譯字幕 | 右側欄依時間順序列出翻譯後的文字，標出說話者和翻譯方向，可以往回捲動 |
| 同語言不翻譯 | 說同一種語言的人，彼此聽到的是原聲，不會呼叫翻譯模型，也不產生費用 |
| 只翻譯有人需要的語言 | 會議裡出現哪些語言，才開哪些翻譯；有人離開或改語言時，系統會自動調整 |
| 16 種語言 | 中文（繁體）、English、日本語、한국어、Español、Français 等，選單裡的語言名稱都用該語言本身書寫 |
| 彩色名字圓圈 | 沒開鏡頭的人顯示名字的第一個字，每個人一種顏色，背景也是同色系的淡色；所有人看到的顏色都一樣 |
| 介面跟著語言切換 | 選中文的人看到中文介面，選其他語言的人看到英文介面，翻譯內容不受影響 |
| 公開邀請網址 | `start.ps1` 會開一個公開的 HTTPS 網址，別台電腦點了邀請連結就能加入 |

## 使用情境：國際學生的期末專題討論

一場線上會議裡有四位與會者，各自用自己的語言說話：

- **林同學**和**王老師**說中文。
- **Emily** 說英文。
- **Yuki** 說日文。

下面的畫面主要是從林同學的角度看的。他選了「中文（繁體）」，所以 Emily 的英文和 Yuki 的日文都會翻成中文給他聽；王老師說的本來就是中文，他聽到的是王老師本人的聲音。

**① 首頁**：按「建立新會議」，就會產生一場新的會議。

![首頁](docs/images/demo-01-home.png)

**② 加入會議**：輸入名字，選擇「我的語言」。這個語言有兩個意思：你用這個語言說話，其他人說的話也會翻成這個語言給你聽。右下的「複製邀請連結」可以把會議連結傳給其他人。

![加入會議的畫面](docs/images/demo-02-prejoin.png)

**③ 等待其他人加入**：只有自己一個人時，畫面中間會顯示邀請連結。左上角的綠點表示 AI 口譯服務已經連線。

![等待其他人加入](docs/images/demo-03-waiting.png)

**④ 聽 AI 口譯**：其他人加入後，沒開鏡頭的人會顯示彩色的名字圓圈。每個人的畫面左上角會標出你聽到的是什麼。Emily 標著「AI 口譯 · English → 中文（繁體）」，表示你聽到的是 AI 把她的英文翻成中文的聲音；王老師標著「原聲」，因為你們說同一種語言。按下方的「字幕」，右側欄會顯示翻譯後的文字。

![聽 AI 口譯，右側顯示翻譯字幕](docs/images/demo-04-ai-interpreter.png)

**⑤ 切換成聽原聲**：按右上角的「聽原聲」，每個人的標示都變成「原聲」，你聽到的是說話者本人的聲音，翻譯只出現在右側的字幕裡。適合想聽說話者語氣，或想練習外語聽力的人。

![聽原聲，翻譯只出現在字幕](docs/images/demo-05-original-voice.png)

**⑥ Emily 看到的畫面**：Emily 選的是 English，所以她看到的是英文介面。每個人的名字圓圈顏色和林同學看到的一樣。林同學和王老師的中文、Yuki 的日文，都會翻成英文給她聽，右側字幕也是英文。

![Emily 看到的英文介面](docs/images/demo-06-english-view.png)

> 這些畫面是用四個模擬的與會者實際開會拍下的。他們的聲音由語音合成（edge-tts）產生，沒有開鏡頭；翻譯和字幕都是 Gemini Live 即時產生的真實結果。

## 會議中的按鈕

| 位置 | 按鈕 | 作用 |
|---|---|---|
| 右上角 | 聽 AI 口譯 / 聽原聲 | 選擇外語發言時要聽 AI 翻譯後的聲音，還是本人的聲音 |
| 右上角 | 我的語言 | 會議中也可以改語言，說話和收聽的語言會一起改 |
| 下方 | 麥克風、攝影機 | 進入會議時預設都是關閉的，需要時再打開 |
| 下方 | 字幕 | 打開或關閉右側的翻譯字幕 |
| 下方 | 邀請 | 複製會議連結 |
| 下方 | 離開 | 離開會議 |

## 系統怎麼運作

系統分成兩個部分：

- **會議網頁**（`src/`）：用 Next.js 寫成，負責視訊、按鈕和字幕的顯示，並決定每位說話者要播放哪一條聲音。
- **口譯代理**（`translator/`）：一支 Python 程式，以「代理（agent）」的身分加入每一場會議，把每個人的聲音送給 Gemini Live 翻譯，再把翻譯後的聲音和字幕送回會議室。

兩者都連到 [LiveKit](https://livekit.io)。LiveKit 是一套開源的即時影音平台，負責在與會者之間傳送聲音、影像和字幕。

```mermaid
flowchart LR
    E(["Emily<br/>English"]) -- 說話 --> R["LiveKit 會議室"]
    R --> A
    subgraph A["口譯代理 translator/"]
        S1["Emily → 中文<br/>Gemini Live"]
        S2["Emily → 日本語<br/>Gemini Live"]
    end
    S1 -- "中文語音＋字幕" --> L(["林同學、王老師<br/>中文"])
    S2 -- "日文語音＋字幕" --> Y(["Yuki<br/>日本語"])
```

運作方式如下：

1. **每個人的語言存在 LiveKit 的參與者屬性 `lang` 裡。** 有人加入、離開或改語言時，口譯代理會重新計算需要哪些翻譯。
2. **每一組「說話者 → 目標語言」開一條 Gemini Live 連線。** 例如上圖中，Emily 說英文，會議裡還有中文和日文的聽眾，所以開兩條：英文翻中文、英文翻日文。說話者和聽眾的語言相同時不開連線，直接聽原聲。
3. **翻譯結果送回會議室。** 每條連線送出兩樣東西：一條名為 `tx:<說話者>:<目標語言>` 的翻譯語音，和一條名為 `lk.translation` 的字幕文字。中文字幕會再用 OpenCC 轉成繁體。
4. **網頁選擇要播放哪一條聲音。** 聽 AI 口譯時，播放對應自己語言的翻譯語音；聽原聲時，播放說話者本人的聲音。

更詳細的說明（翻譯連線的數量怎麼算、音訊格式等）請看 [docs/專案說明.md](docs/專案說明.md)。

## 安裝與啟動

### 需要準備的東西

| 項目 | 說明 |
|---|---|
| [LiveKit Cloud](https://cloud.livekit.io) 帳號 | 免費方案就可以用。建立專案後，可以拿到 `LIVEKIT_URL`、`LIVEKIT_API_KEY`、`LIVEKIT_API_SECRET` |
| [Gemini API 金鑰](https://aistudio.google.com/apikey) | 口譯代理用它呼叫 Gemini Live |
| Python 3.11 以上和 [uv](https://docs.astral.sh/uv/) | 執行口譯代理 |
| Node.js 20 以上和 [pnpm](https://pnpm.io) | 執行會議網頁 |
| [cloudflared](https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/downloads/)（選用） | 讓別台電腦透過公開網址加入會議。Windows 用 `winget install Cloudflare.cloudflared` 安裝，不需要註冊帳號 |

### 步驟

**1. 下載專案**

```bash
git clone https://github.com/dr-chenglung/live-interpreter-call.git
cd live-interpreter-call
```

**2. 安裝套件並建立設定檔**

```bash
pnpm run setup
```

這個指令會安裝會議網頁和口譯代理的套件，並建立兩個設定檔：`.env.local` 和 `translator/.env.local`。

**3. 填入金鑰**

- `.env.local`：填入 LiveKit 的三個設定。
- `translator/.env.local`：填入同一組 LiveKit 設定，再加上 `GEMINI_API_KEY`。

**4. 啟動**

Windows 可以在專案最上層執行：

```powershell
.\start.ps1           # 啟動口譯代理、會議網頁和公開網址，好了會自動打開瀏覽器
.\start.ps1 -Local    # 只在這台電腦使用，不開公開網址
.\stop.ps1            # 全部停止，並關掉所有視窗
```

也可以直接雙擊 `start.bat`、`stop.bat`。

**公開網址**：如果有安裝 cloudflared，`start.ps1` 會用 Cloudflare 的臨時通道產生一個 `https://xxxx.trycloudflare.com` 網址，顯示在視窗裡並複製到剪貼簿，再用這個網址打開瀏覽器。這樣會議裡的邀請連結就是公開網址，別台電腦點了就能加入。

- 一定要用 HTTPS：瀏覽器只允許 `https://` 網址或 `localhost` 使用麥克風和攝影機，用 `http://IP:3000` 連進來的人沒辦法說話。
- 網址每次啟動都不一樣，要重新傳連結。
- 拿到網址的人都能進會議，並使用你的 LiveKit 和 Gemini 額度，用完請執行 `stop.ps1`。

其他作業系統可以用一個指令同時啟動網頁和口譯代理：

```bash
pnpm run dev
```

最後用瀏覽器打開 <http://localhost:3000>，按「建立新會議」，再把會議連結傳給其他人。第一次聽到 AI 口譯前，如果畫面出現「點這裡開啟聲音」，請點一下，這是瀏覽器要求的。

> 專案資料夾的路徑請只用英文、數字和符號。路徑裡有中文字時，`pnpm install` 在 Windows 上可能會直接中止、不顯示錯誤訊息。

## 設定

| 設定 | 預設值 | 位置 |
|---|---|---|
| 每場會議最多人數 | 8 | `src/lib/config.ts` 和 `src/app/api/token/route.ts` 的 `MAX_PARTICIPANTS` |
| Gemini 模型 | `gemini-3.5-live-translate-preview` | `translator/src/config.py` 的 `GEMINI_MODEL` |
| 說話者關掉麥克風後，翻譯連線保留多久 | 10 秒 | `translator/src/config.py` 的 `SESSION_GRACE_SEC` |
| 語言改變後，等多久才重新計算翻譯 | 0.25 秒 | `translator/src/config.py` 的 `RECONCILE_DEBOUNCE_SEC` |
| 提供的語言 | 16 種 | `src/lib/languages.ts` |

**費用提醒**：每一組「說話者 → 目標語言」都是一條 Gemini Live 連線。會議裡的語言種類越多，同時開的連線就越多。說同一種語言的人越多，反而不會增加連線。

## 測試

口譯代理計算「需要哪些翻譯連線」的邏輯有測試：

```bash
cd translator
uv run pytest
```

## 資料夾內容

| 路徑 | 內容 |
|---|---|
| `src/app/page.tsx` | 首頁：建立新會議 |
| `src/app/session/[id]/page.tsx` | 加入會議的畫面：輸入名字、選語言、複製邀請連結 |
| `src/app/session/[id]/room/` | 會議畫面：視訊方框、按鈕列、聽 AI 口譯 / 聽原聲的切換、字幕欄 |
| `src/app/session/[id]/room/useTranslationRouting.ts` | 決定每位說話者要播放原聲還是翻譯語音 |
| `src/app/api/token/route.ts` | 產生 LiveKit 連線權杖，並請口譯代理加入會議 |
| `src/lib/languages.ts` | 16 種語言 |
| `src/lib/i18n.ts` | 介面文字（中文、英文） |
| `translator/src/agent.py` | 口譯代理的進入點 |
| `translator/src/router.py` | 依照會議裡的語言，決定要開哪些翻譯連線 |
| `translator/src/session.py` | 一條 Gemini Live 翻譯連線（一位說話者 → 一種語言） |
| `start.ps1`、`stop.ps1` | Windows 的啟動和停止腳本 |
| `docs/專案說明.md` | 更詳細的系統說明 |
| `docs/images/` | README 用的執行畫面和影片封面 |
| `docs/videos/live-interpreter-demo.mp4` | 示範影片的原始檔 |

## 部署

- **口譯代理**：可以部署到 LiveKit Cloud Agents。在 `translator/` 執行 `lk agent create --secrets-file .env.local .`（第一次），之後用 `lk agent deploy` 更新。
- **會議網頁**：任何能執行 Next.js 的地方都可以，專案附有 `Dockerfile`。主機上要設定 `LIVEKIT_URL`、`LIVEKIT_API_KEY`、`LIVEKIT_API_SECRET`。

## 使用的技術

- 會議網頁：Next.js 16、React 19、`@livekit/components-react`、`livekit-client`
- 口譯代理：`livekit-agents`、Gemini Live API（`translationConfig`）、OpenCC（簡體轉繁體）
- 套件管理：pnpm、uv

## 授權

MIT
