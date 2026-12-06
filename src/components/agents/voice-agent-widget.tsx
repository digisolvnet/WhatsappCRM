"use client";

import { useState, useRef } from "react";
import { Mic, MicOff, PhoneCall, PhoneOff, Volume2 } from "lucide-react";
import { toast } from "sonner";

export function VoiceAgentWidget() {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [reply, setReply] = useState("");
  const [status, setStatus] = useState("Idle — Click Start Voice Call to test");
  const recognitionRef = useRef<any>(null);

  const speak = (text: string) => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.rate = 1;
      utter.pitch = 1;
      window.speechSynthesis.speak(utter);
    }
  };

  const handleStartCall = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      toast.error("Voice recognition is not supported in this browser. Please use Chrome or Edge.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setIsListening(true);
      setStatus("Listening... Speak your question");
    };

    recognition.onresult = async (event: any) => {
      const spokenText = event.results[0][0].transcript;
      setTranscript(spokenText);
      setStatus("Thinking...");

      try {
        const res = await fetch("/api/ai/playground", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: spokenText }),
        });
        const data = await res.json();
        const aiText =
          data.reply ||
          data.message ||
          "Thank you for calling DIGISOLVNET! Our WhatsApp CRM plans start at ₹999 per month with Official Meta Cloud API.";
        setReply(aiText);
        setStatus("Speaking response...");
        speak(aiText);
      } catch {
        const fallback =
          "Welcome to DIGISOLVNET WhatsApp CRM. Our plans start at ₹999 per month.";
        setReply(fallback);
        speak(fallback);
      } finally {
        setIsListening(false);
      }
    };

    recognition.onerror = (event: any) => {
      setIsListening(false);
      const errMsg =
        event?.error === "not-allowed"
          ? "Microphone permission denied. Please allow mic access in your browser."
          : `Voice error: ${event?.error || "Microphone unavailable"}`;
      setStatus(errMsg);
      toast.error(errMsg);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;
    recognition.start();
  };

  const handleStopCall = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsListening(false);
    setStatus("Call ended");
  };

  return (
    <div className="rounded-xl border border-emerald-500/30 bg-card p-5 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-bold text-foreground flex items-center gap-2">
            <Volume2 className="h-4 w-4 text-emerald-400" />
            Built-in AI Voice Agent (Zero Third-Party Cost)
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            Uses built-in browser Speech-to-Text &amp; Text-to-Speech powered by your Knowledge Base.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {!isListening ? (
            <button
              type="button"
              onClick={handleStartCall}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-600 transition-colors"
            >
              <PhoneCall className="h-3.5 w-3.5" />
              Start Voice Call
            </button>
          ) : (
            <button
              type="button"
              onClick={handleStopCall}
              className="inline-flex items-center gap-1.5 rounded-lg bg-rose-500 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-600 transition-colors"
            >
              <PhoneOff className="h-3.5 w-3.5" />
              End Call
            </button>
          )}
        </div>
      </div>

      <div className="rounded-lg border border-border bg-muted/40 p-3 text-xs space-y-2">
        <div className="flex items-center gap-2 text-muted-foreground">
          {isListening ? (
            <Mic className="h-3.5 w-3.5 text-emerald-400 animate-pulse" />
          ) : (
            <MicOff className="h-3.5 w-3.5" />
          )}
          <span>{status}</span>
        </div>
        {transcript && (
          <div>
            <span className="font-semibold text-foreground">Customer:</span>{" "}
            <span className="text-muted-foreground">{transcript}</span>
          </div>
        )}
        {reply && (
          <div>
            <span className="font-semibold text-emerald-400">AI Voice Agent:</span>{" "}
            <span className="text-foreground">{reply}</span>
          </div>
        )}
      </div>
    </div>
  );
}
