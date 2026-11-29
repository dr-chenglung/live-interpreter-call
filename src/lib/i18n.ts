"use client";

import { createContext, useContext, useSyncExternalStore } from "react";

/**
 * UI text in two languages. The UI follows each person's own language:
 * Chinese for "zh-*", English for every other language (the people in a
 * call speak many languages, so a Chinese-only UI would lock most of them
 * out). Translated speech and captions are not affected by this.
 */
export type Locale = "zh" | "en";

export function localeFor(lang: string | null | undefined): Locale {
  return lang?.toLowerCase().startsWith("zh") ? "zh" : "en";
}

const zh = {
  // Home
  tagline: "多語即時口譯會議。每個人選自己的語言，別人說的話會即時翻成你的語言，用聽的就懂。",
  creating: "建立中…",
  create: "建立新會議",
  step1: "選擇你的語言，再打開麥克風或攝影機",
  step2: "把會議連結傳給要參加的人",
  step3: "外語發言會由 Gemini Live 即時翻成你的語言，可以聽 AI 口譯，也可以聽原聲看字幕",
  poweredBy: "使用 Gemini Live API 與 LiveKit",
  // Pre-join
  joinTitle: "加入會議",
  joinIntro: "選擇你的語言：你用這個語言說話，其他人說的話也會翻成這個語言給你聽。",
  nameLabel: "你的名字",
  namePlaceholder: "例如：王小明",
  langLabel: "我的語言",
  join: "加入會議",
  copyLink: "複製邀請連結",
  linkCopied: "已複製連結！",
  mediaNote: "進入會議後，麥克風和攝影機預設是關閉的，需要時再打開。",
  // Connecting
  connecting: "連線中…",
  joinFailed: "無法加入會議",
  backHome: "回到首頁",
  tokenFailed: "無法取得連線權杖（{status}）",
  enableAudio: "🔊 點這裡開啟聲音（才聽得到 AI 口譯）",
  // In call
  people: "{n} 人",
  metaTranslated: "外語會翻成",
  metaOriginal: "聽原聲，字幕翻成",
  agentOn: "口譯服務已連線",
  agentOff: "口譯服務未連線",
  agentOffTitle: "翻譯代理沒有加入這場會議，聽不到 AI 口譯，也不會有字幕。請確認翻譯代理有在執行。",
  alone: "目前只有你一個人",
  waiting: "等待其他人加入",
  shareHint: "把下面的連結傳給其他人。有人用不同的語言加入時，系統會自動開始翻譯。",
  copy: "複製",
  copied: "已複製",
  // Hear mode
  hearAria: "聽哪一種聲音",
  hearAi: "聽 AI 口譯",
  hearAiShort: "AI 口譯",
  hearAiTitle: "外語發言時，聽 AI 翻譯成你的語言後的聲音",
  hearOriginal: "聽原聲",
  hearOriginalShort: "原聲",
  hearOriginalTitle: "聽說話者本人的聲音，翻譯只出現在字幕",
  // Language pill
  myLang: "我的語言",
  chooseLang: "選擇語言",
  langAria: "我的語言（說話和收聽都用這個語言）",
  // Control bar
  micOn: "麥克風開",
  micOff: "麥克風關",
  camOn: "攝影機開",
  camOff: "攝影機關",
  captions: "字幕",
  invite: "邀請",
  leave: "離開",
  leaveTitle: "離開會議",
  // Tile
  micOffTitle: "麥克風已關閉",
  badgeAi: "AI 口譯 · {src} → {tgt}",
  badgeAiShort: "AI 口譯",
  badgeOriginal: "原聲 · {src}",
  badgeOriginalShort: "原聲",
  badgeAiTitle: "你聽到的是 AI 把{src}翻成{tgt}的聲音",
  badgeOrigTxTitle: "你聽到的是本人的聲音，翻譯只出現在字幕",
  badgeSameTitle: "你們說同一種語言，聽到的是本人的聲音",
  // Captions
  captionsTitle: "字幕 · {lang}",
  close: "關閉",
  closeCaptions: "關閉字幕",
  captionsEmpty: "還沒有字幕。說其他語言的人發言時，翻譯後的文字會出現在這裡。",
  you: "你",
};

export type MessageKey = keyof typeof zh;

const en: Record<MessageKey, string> = {
  tagline: "Video calls across languages. Everyone picks a language, and what others say is translated into yours as speech, right away.",
  creating: "Creating…",
  create: "Create a meeting",
  step1: "Pick your language, then turn on your mic or camera",
  step2: "Send the meeting link to the people who will join",
  step3: "Gemini Live translates other languages into yours. Listen to the AI interpreter, or to the original voice with captions",
  poweredBy: "Built with Gemini Live API and LiveKit",
  joinTitle: "Join the meeting",
  joinIntro: "Pick your language. You speak in this language, and you hear everyone else translated into it.",
  nameLabel: "Your name",
  namePlaceholder: "For example: Emily",
  langLabel: "My language",
  join: "Join the meeting",
  copyLink: "Copy invite link",
  linkCopied: "Link copied!",
  mediaNote: "Your mic and camera are off when you join. Turn them on when you need them.",
  connecting: "Connecting…",
  joinFailed: "Could not join the meeting",
  backHome: "Back to home",
  tokenFailed: "Could not get an access token ({status})",
  enableAudio: "🔊 Click here to turn on sound (needed for the AI interpreter)",
  people: "{n} people",
  metaTranslated: "Other languages are translated into",
  metaOriginal: "Original voice, captions in",
  agentOn: "Interpreter connected",
  agentOff: "Interpreter not connected",
  agentOffTitle: "The translator agent is not in this meeting, so there is no AI interpreter and no captions. Check that the translator agent is running.",
  alone: "You are the only one here",
  waiting: "Waiting for others",
  shareHint: "Send the link below to the others. Translation starts by itself when someone joins with a different language.",
  copy: "Copy",
  copied: "Copied",
  hearAria: "Which voice to hear",
  hearAi: "AI interpreter",
  hearAiShort: "AI",
  hearAiTitle: "When someone speaks another language, hear the AI voice in your language",
  hearOriginal: "Original voice",
  hearOriginalShort: "Original",
  hearOriginalTitle: "Hear the speaker's own voice. The translation is shown only in the captions",
  myLang: "My language",
  chooseLang: "Choose a language",
  langAria: "My language (you speak and listen in this language)",
  micOn: "Mic on",
  micOff: "Mic off",
  camOn: "Camera on",
  camOff: "Camera off",
  captions: "Captions",
  invite: "Invite",
  leave: "Leave",
  leaveTitle: "Leave the meeting",
  micOffTitle: "Microphone is off",
  badgeAi: "AI interpreter · {src} → {tgt}",
  badgeAiShort: "AI",
  badgeOriginal: "Original · {src}",
  badgeOriginalShort: "Original",
  badgeAiTitle: "You hear the AI voice that translates {src} into {tgt}",
  badgeOrigTxTitle: "You hear the speaker's own voice. The translation is shown only in the captions",
  badgeSameTitle: "You speak the same language, so you hear the speaker's own voice",
  captionsTitle: "Captions · {lang}",
  close: "Close",
  closeCaptions: "Close captions",
  captionsEmpty: "No captions yet. When someone speaks another language, the translated text appears here.",
  you: "You",
};

const MESSAGES: Record<Locale, Record<MessageKey, string>> = { zh, en };

export type Translate = (
  key: MessageKey,
  vars?: Record<string, string | number>,
) => string;

export function makeT(locale: Locale): Translate {
  return (key, vars) => {
    let text = MESSAGES[locale][key];
    for (const [name, value] of Object.entries(vars ?? {})) {
      text = text.replaceAll(`{${name}}`, String(value));
    }
    return text;
  };
}

/** The locale of the call screen, set once from the person's language. */
export const LocaleContext = createContext<Locale>("zh");

export function useT(): Translate {
  return makeT(useContext(LocaleContext));
}

/**
 * The browser's language (e.g. "en-US"). On the server, and during the
 * first client render, it is "zh-TW" so both renders match.
 */
export function useBrowserLanguage(): string {
  return useSyncExternalStore(
    () => () => {},
    () => navigator.language,
    () => "zh-TW",
  );
}
