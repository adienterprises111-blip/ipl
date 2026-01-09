
import { GoogleGenAI, Modality } from "@google/genai";

const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
// Initialize AI
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

// Global state to manage TTS cooldown and concurrency
let isAiTtsOnCooldown = false;
const COOLDOWN_DURATION = 60000; // 1 minute
let cooldownTimer: number | null = null;

function decode(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

const startCooldown = () => {
  if (isAiTtsOnCooldown) return;
  isAiTtsOnCooldown = true;
  console.warn("Gemini TTS entered cooldown due to rate limiting. Falling back to browser speech.");
  if (cooldownTimer) window.clearTimeout(cooldownTimer);
  cooldownTimer = window.setTimeout(() => {
    isAiTtsOnCooldown = false;
    console.info("Gemini TTS cooldown lifted.");
  }, COOLDOWN_DURATION);
};

export const playIPLTrumpet = () => {
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }

  const now = audioCtx.currentTime;
  
  const playNote = (freq: number, start: number, duration: number, type: OscillatorType = 'square') => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(0.2, start + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.01, start + duration);
    
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    
    osc.start(start);
    osc.stop(start + duration);
  };

  const tempo = 0.15;
  playNote(392.00, now, 0.2); // G4
  playNote(392.00, now + tempo, 0.2); // G4
  playNote(392.00, now + tempo * 2, 0.2); // G4
  playNote(523.25, now + tempo * 3, 0.6); // C5
  
  playNote(392.00, now + tempo * 6, 0.2); // G4
  playNote(329.63, now + tempo * 7, 0.2); // E4
  playNote(261.63, now + tempo * 8, 0.6); // C4
};

// Local TTS fallback with styling
const localSpeak = (text: string, rate = 1.1) => {
  // Cancel any ongoing speech to avoid overlap
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.rate = rate;
  utter.pitch = 1.0;
  window.speechSynthesis.speak(utter);
};

export const announcePlayer = async (name: string, role: string, team: string) => {
  const text = `${name}. ${role}. ${team}.`;
  
  if (isAiTtsOnCooldown) {
    localSpeak(text, 1.2);
    return;
  }

  try {
    const prompt = `Announce clearly and energetically: ${name}, ${role}, from ${team}.`;
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text: prompt }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Kore' },
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (base64Audio) {
      if (audioCtx.state === 'suspended') await audioCtx.resume();
      const audioBuffer = await decodeAudioData(decode(base64Audio), audioCtx, 24000, 1);
      const source = audioCtx.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(audioCtx.destination);
      source.start();
    } else {
      localSpeak(text, 1.2);
    }
  } catch (error: any) {
    // If we hit a 429, trigger cooldown
    if (error?.message?.includes('429') || error?.status === 429 || error?.code === 429) {
      startCooldown();
    }
    console.error("TTS Announcement failed:", error);
    localSpeak(text, 1.2);
  }
};

export const announceBuyer = async (buyerName: string, playerName: string, price: number) => {
  const text = `Sold! ${playerName} to ${buyerName} for ${price} points.`;

  if (isAiTtsOnCooldown) {
    localSpeak(text, 1.1);
    return;
  }

  try {
    const prompt = `Excitedly announce: "SOLD! ${playerName} is bought by ${buyerName} for ${price} points!"`;
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text: prompt }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Puck' },
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (base64Audio) {
      if (audioCtx.state === 'suspended') await audioCtx.resume();
      const audioBuffer = await decodeAudioData(decode(base64Audio), audioCtx, 24000, 1);
      const source = audioCtx.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(audioCtx.destination);
      source.start();
    } else {
      localSpeak(text, 1.1);
    }
  } catch (error: any) {
    if (error?.message?.includes('429') || error?.status === 429 || error?.code === 429) {
      startCooldown();
    }
    console.error("Buyer TTS failed:", error);
    localSpeak(text, 1.1);
  }
};

export const playSound = (type: 'bid' | 'sold' | 'skip' | 'unsold') => {
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }

  const oscillator = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();

  oscillator.connect(gainNode);
  gainNode.connect(audioCtx.destination);

  const now = audioCtx.currentTime;

  switch (type) {
    case 'bid':
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(440, now);
      oscillator.frequency.exponentialRampToValueAtTime(880, now + 0.1);
      gainNode.gain.setValueAtTime(0.1, now);
      gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
      oscillator.start(now);
      oscillator.stop(now + 0.1);
      break;
    case 'sold':
      oscillator.type = 'square';
      oscillator.frequency.setValueAtTime(150, now);
      gainNode.gain.setValueAtTime(0.2, now);
      gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
      oscillator.start(now);
      oscillator.stop(now + 0.3);
      break;
    case 'skip':
    case 'unsold':
      oscillator.type = 'sawtooth';
      oscillator.frequency.setValueAtTime(200, now);
      oscillator.frequency.linearRampToValueAtTime(100, now + 0.2);
      gainNode.gain.setValueAtTime(0.1, now);
      gainNode.gain.linearRampToValueAtTime(0.01, now + 0.2);
      oscillator.start(now);
      oscillator.stop(now + 0.2);
      break;
  }
};
