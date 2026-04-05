import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI } from '@google/genai';
import { Camera, Mic, Send, Square, Trash2, User, Sparkles, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

type Message = {
  role: 'assistant' | 'user';
  content: string;
  imagePreview?: string;
};

type AIChatProps = {
  embedded?: boolean;
  autoFocusInput?: boolean;
  onClose?: () => void;
};

type ImageAttachment = {
  base64: string;
  mimeType: string;
  preview: string;
  name: string;
};

type SpeechRecognitionAlternative = {
  transcript: string;
};

type SpeechRecognitionResult = {
  0: SpeechRecognitionAlternative;
  isFinal: boolean;
  length: number;
};

type SpeechRecognitionResultList = {
  [index: number]: SpeechRecognitionResult;
  length: number;
};

type SpeechRecognitionEvent = Event & {
  results: SpeechRecognitionResultList;
};

type SpeechRecognitionErrorEvent = Event & {
  error: string;
};

type BrowserSpeechRecognition = {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((event: SpeechRecognitionEvent) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
};

type SpeechRecognitionConstructor = new () => BrowserSpeechRecognition;

declare global {
  interface Window {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  }
}

function readFileAsDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
        return;
      }

      reject(new Error('Unable to read selected image.'));
    };
    reader.onerror = () => reject(new Error('Unable to read selected image.'));
    reader.readAsDataURL(file);
  });
}

function renderReadableMessage(content: string) {
  const sections = content
    .split(/\n\s*\n/)
    .map((section) => section.trim())
    .filter(Boolean);

  return sections.map((section, index) => {
    const lines = section
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);
    const isList = lines.every((line) => /^([-*]|\d+\.)\s+/.test(line));
    const isHeading = lines.length === 1 && /:$/.test(lines[0]) && lines[0].length < 80;
    const isEquationBlock = lines.every((line) =>
      /[=+\-*/^]|sqrt|sin|cos|tan|log|ln|velocity|acceleration|force|energy|mass|time|distance/i.test(line)
    );

    if (isHeading) {
      return (
        <h4 key={`${section}-${index}`} className="text-sm font-semibold text-white">
          {lines[0]}
        </h4>
      );
    }

    if (isList) {
      return (
        <ul key={`${section}-${index}`} className="space-y-2 pl-5">
          {lines.map((line, lineIndex) => (
            <li key={`${line}-${lineIndex}`} className="list-disc">
              {line.replace(/^([-*]|\d+\.)\s+/, '')}
            </li>
          ))}
        </ul>
      );
    }

    if (isEquationBlock && lines.length > 1) {
      return (
        <div
          key={`${section}-${index}`}
          className="rounded-xl border border-white/10 bg-black/20 px-4 py-3 font-mono text-[13px] text-amber-100/90"
        >
          {lines.map((line, lineIndex) => (
            <p key={`${line}-${lineIndex}`} className="whitespace-pre-wrap">
              {line}
            </p>
          ))}
        </div>
      );
    }

    return (
      <p key={`${section}-${index}`} className="whitespace-pre-wrap">
        {section}
      </p>
    );
  });
}

export const AIChat = ({ embedded = false, autoFocusInput = false, onClose }: AIChatProps) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content:
        "Hello! I'm Shishimanu, your AI learning architect. How can I help you design your learning universe today?"
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [selectedImage, setSelectedImage] = useState<ImageAttachment | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);
  const interimTranscriptRef = useRef('');

  const apiKey =
    import.meta.env.VITE_GEMINI_API_KEY ||
    (globalThis as { process?: { env?: { GEMINI_API_KEY?: string } } }).process?.env?.GEMINI_API_KEY;

  useEffect(() => {
    if (!autoFocusInput) return;

    const frame = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });

    return () => window.cancelAnimationFrame(frame);
  }, [autoFocusInput]);

  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();
    };
  }, []);

  const clearSelectedImage = () => {
    setSelectedImage(null);

    if (imageInputRef.current) {
      imageInputRef.current.value = '';
    }
  };

  const handleImageSelected = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: 'Please choose an image file so I can analyze it with your question.'
        }
      ]);
      return;
    }

    try {
      const dataUrl = await readFileAsDataUrl(file);
      const [, base64 = ''] = dataUrl.split(',');

      setSelectedImage({
        base64,
        mimeType: file.type,
        preview: dataUrl,
        name: file.name
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to load the image.';
      setMessages((prev) => [...prev, { role: 'assistant', content: message }]);
    }
  };

  const startVoiceInput = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: 'Voice input is not supported in this browser yet. Try Chrome or Edge.'
        }
      ]);
      return;
    }

    if (!recognitionRef.current) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onresult = (event) => {
        let finalTranscript = '';
        let interimTranscript = '';
        const previousInterim = interimTranscriptRef.current;

        for (let i = 0; i < event.results.length; i += 1) {
          const result = event.results[i];
          const transcript = result[0]?.transcript ?? '';

          if (result.isFinal) {
            finalTranscript += transcript;
          } else {
            interimTranscript += transcript;
          }
        }

        setInput((current) => {
          const base = previousInterim && current.endsWith(previousInterim)
            ? current.slice(0, -previousInterim.length).trimEnd()
            : current;
          const spokenText = `${finalTranscript}${interimTranscript}`.trim();

          if (!spokenText) {
            return current;
          }

          return [base, spokenText].filter(Boolean).join(base ? ' ' : '');
        });
        interimTranscriptRef.current = interimTranscript;
      };

      recognition.onerror = (event) => {
        setIsListening(false);

        if (event.error !== 'no-speech') {
          setMessages((prev) => [
            ...prev,
            {
              role: 'assistant',
              content: `Voice input stopped because of a microphone issue: ${event.error}`
            }
          ]);
        }
      };

      recognition.onend = () => {
        setIsListening(false);
        interimTranscriptRef.current = '';
      };

      recognitionRef.current = recognition;
    }

    interimTranscriptRef.current = '';
    recognitionRef.current.start();
    setIsListening(true);
  };

  const stopVoiceInput = () => {
    recognitionRef.current?.stop();
    setIsListening(false);
  };

  const handleSend = async () => {
    const prompt = input.trim();
    if ((!prompt && !selectedImage) || isLoading) return;

    const userMessage = {
      role: 'user' as const,
      content: prompt || 'Please analyze this image and help me with it.',
      imagePreview: selectedImage?.preview
    };
    const nextMessages: Message[] = [...messages, userMessage];

    setMessages(nextMessages);
    setInput('');
    setIsLoading(true);

    if (!apiKey) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content:
            "I’m ready to help, but the Gemini API key is missing. Add VITE_GEMINI_API_KEY or GEMINI_API_KEY in your .env.local file to enable live Shishimanu responses."
        }
      ]);
      setIsLoading(false);
      return;
    }

    try {
      const ai = new GoogleGenAI({ apiKey });
      const history = nextMessages.map((message) => {
        const parts: Array<
          | { text: string }
          | { inlineData: { mimeType: string; data: string } }
        > = [{ text: message.content }];

        if (message.imagePreview === selectedImage?.preview && selectedImage) {
          parts.push({
            inlineData: {
              mimeType: selectedImage.mimeType,
              data: selectedImage.base64
            }
          });
        }

        return {
          role: message.role === 'assistant' ? 'model' : 'user',
          parts
        };
      });

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: history,
        config: {
          systemInstruction:
            'You are Shishimanu, a futuristic AI learning architect inside the Edu-Architect platform. Format every answer so it feels easy to read, similar to a strong tutoring chat. Use short sections, short paragraphs, and simple bullet points. For math and physics questions, explain in this order whenever useful: What is given, Formula, Step-by-step solution, Final answer, and Quick intuition. Put formulas and calculations on separate lines. Avoid long dense blocks. Keep the tone supportive, practical, and clear. Suggest learning paths, study tactics, project ideas, and next steps when relevant. When the user shares an image, analyze what is visible and connect it to the user’s learning goal.'
        }
      });

      const reply =
        response.text?.trim() ||
        "I’ve analyzed your request and I’m ready to help shape your next learning step. Ask me for a roadmap, study plan, or project sequence.";

      setMessages((prev) => [...prev, { role: 'assistant', content: reply }]);
      clearSelectedImage();
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unknown error';
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: `I ran into a connection issue while contacting Gemini: ${message}`
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const chatCard = (
    <>
      {!embedded ? (
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-yellow-500 shadow-[0_0_40px_rgba(234,179,8,0.3)]"
          >
            <BrandLogo
              className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-yellow-500"
              imageClassName="w-full h-full object-contain p-2"
              fallbackClassName="flex h-full w-full items-center justify-center rounded-3xl bg-yellow-500"
              labelClassName="text-white text-lg font-bold"
            />
          </motion.div>
          <h2 className="mb-4 text-4xl font-bold text-white">
            Chat with <span className="text-yellow-300">Shishimanu</span>
          </h2>
          <p className="text-amber-50/55">
            Experience the power of personalized AI assistance in real-time.
          </p>
        </div>
      ) : null}

      <div
        className={`bg-white/5 border border-white/10 overflow-hidden backdrop-blur-xl flex flex-col shadow-2xl ${embedded ? 'h-[75vh] max-h-[760px] rounded-[2rem]' : 'h-[600px] rounded-[2.5rem]'}`}
      >
        <div className="px-8 py-6 border-b border-white/10 flex items-center justify-between bg-white/5">
          <div className="flex items-center gap-4">
            <div className="relative">
              <BrandLogo
                className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-white/10 bg-yellow-500"
                imageClassName="w-full h-full object-contain p-1"
                fallbackClassName="flex h-full w-full items-center justify-center rounded-full bg-yellow-500"
                labelClassName="text-white text-[10px] font-bold"
              />
              <div className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-[#050505] bg-yellow-300" />
            </div>
            <div>
              <h3 className="text-white font-bold">Shishimanu</h3>
              <p className="text-[10px] font-bold uppercase tracking-widest text-amber-300">
                {isListening ? 'Listening' : 'Online'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Sparkles className="h-5 w-5 animate-pulse text-yellow-300" />
            {embedded && onClose ? (
              <button
                type="button"
                onClick={onClose}
                aria-label="Close chat"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition-colors hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            ) : null}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-8 space-y-6">
          <AnimatePresence initial={false}>
            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className={`flex items-start gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
              >
                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                    msg.role === 'assistant' ? 'bg-yellow-500' : 'bg-white/10'
                  }`}
                >
                  {msg.role === 'assistant' ? (
                    <BrandLogo
                      className="w-8 h-8 rounded-full overflow-hidden flex items-center justify-center"
                      imageClassName="w-full h-full object-contain p-0.5"
                      fallbackClassName="flex h-full w-full items-center justify-center rounded-full bg-yellow-500"
                      labelClassName="text-white text-[9px] font-bold"
                    />
                  ) : (
                    <User className="w-4 h-4 text-white" />
                  )}
                </div>
                <div
                  className={`max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed ${
                    msg.role === 'assistant'
                      ? 'bg-white/5 border border-white/10 text-amber-50/80'
                      : 'bg-yellow-500 text-[#2a1800]'
                  }`}
                >
                  {msg.imagePreview ? (
                    <img
                      src={msg.imagePreview}
                      alt="Uploaded by user"
                      className="mb-3 max-h-52 w-full rounded-2xl object-cover"
                    />
                  ) : null}
                  <div className="space-y-3">
                    {renderReadableMessage(msg.content)}
                  </div>
                </div>
              </motion.div>
            ))}
            {isLoading ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className="flex items-start gap-4"
              >
                <BrandLogo
                  className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-yellow-500"
                  imageClassName="w-full h-full object-contain p-0.5"
                  fallbackClassName="flex h-full w-full items-center justify-center rounded-full bg-yellow-500"
                  labelClassName="text-white text-[9px] font-bold"
                />
                <div className="max-w-[80%] rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-relaxed text-amber-50/80">
                  Shishimanu is architecting your response...
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>

        <div className="p-6 bg-white/5 border-t border-white/10">
          <input
            ref={imageInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            onChange={handleImageSelected}
            className="hidden"
          />

          {selectedImage ? (
            <div className="mb-4 flex items-center gap-3 rounded-2xl border border-yellow-200/16 bg-white/5 p-3">
              <img
                src={selectedImage.preview}
                alt="Selected for Shishimanu"
                className="h-14 w-14 rounded-xl object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-white">{selectedImage.name}</p>
                <p className="text-xs text-amber-50/45">
                  Attached for image-based help
                </p>
              </div>
              <button
                type="button"
                onClick={clearSelectedImage}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white transition-colors hover:bg-white/10"
                aria-label="Remove selected image"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ) : null}

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => imageInputRef.current?.click()}
              className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-white transition-colors hover:bg-white/10"
              aria-label="Upload or capture an image"
            >
              <Camera className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={isListening ? stopVoiceInput : startVoiceInput}
              className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border transition-colors ${
                isListening
                  ? 'border-red-400/30 bg-red-500/15 text-red-200'
                  : 'border-white/10 bg-white/5 text-white hover:bg-white/10'
              }`}
              aria-label={isListening ? 'Stop voice input' : 'Start voice input'}
            >
              {isListening ? <Square className="h-4 w-4" /> : <Mic className="h-5 w-5" />}
            </button>

            <div className="relative flex-1">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSend()}
                placeholder="Ask Shishimanu anything..."
                autoFocus={autoFocusInput}
                className="w-full rounded-2xl border border-yellow-200/16 bg-white/5 px-6 py-4 pr-16 text-white outline-none transition-all placeholder:text-amber-50/25 focus:border-yellow-300/50"
              />
              <button
                type="button"
                onClick={handleSend}
                disabled={isLoading}
                className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-xl bg-yellow-500 text-[#2a1800] transition-all hover:bg-yellow-400 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );

  if (embedded) {
    return chatCard;
  }

  return (
    <section className="py-24 bg-[#050505] relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4">{chatCard}</div>
    </section>
  );
};
