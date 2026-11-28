"use client";

import { useState } from "react";
import { Sparkles, Loader2, ArrowRight, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

interface AiWorkflowGeneratorProps {
  target: "automation" | "flow";
  onGenerated?: (template: any) => void;
}

export function AiWorkflowGenerator({ target, onGenerated }: AiWorkflowGeneratorProps) {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [generated, setGenerated] = useState<any>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) {
      toast.error("Please describe your use case or flow first.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/ai/generate-workflow", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, target }),
      });
      const data = await res.json();
      if (res.ok && data.template) {
        if (onGenerated) {
          setGenerated(data.template);
          toast.success(`AI ${target === "flow" ? "Flow" : "Automation"} loaded into builder!`);
          onGenerated(data.template);
        } else {
          // Persist the generated template to the database so it appears in the list immediately
          const saveEndpoint = target === "flow" ? "/api/flows" : "/api/automations";
          const saveRes = await fetch(saveEndpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data.template),
          });
          if (saveRes.ok) {
            setGenerated(data.template);
            toast.success(`AI ${target === "flow" ? "Flow" : "Automation"} created & saved!`);
            window.location.reload();
          } else {
            setGenerated(data.template);
            toast.success(`AI ${target === "flow" ? "Flow" : "Automation"} template generated!`);
          }
        }
      } else {
        toast.error(data.error || "Failed to generate template");
      }
    } catch (err: any) {
      toast.error(err.message || "Network error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-4 space-y-3 mb-6">
      <div className="flex items-center gap-2">
        <Sparkles className="h-4 w-4 text-emerald-400" />
        <h3 className="text-sm font-semibold text-foreground">
          AI {target === "flow" ? "Flow" : "Automation"} Generator
        </h3>
        <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-400">
          Beta
        </span>
      </div>
      <p className="text-xs text-muted-foreground">
        Describe your use case in plain English (e.g., &ldquo;When a customer asks about pricing, send our Pro plan details and tag them Hot Lead&rdquo;).
      </p>
      <form onSubmit={handleGenerate} className="flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder={`Describe your ${target} use case...`}
          className="flex-1 rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-emerald-500"
        />
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-emerald-500 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-600 transition-colors disabled:opacity-50 shrink-0"
        >
          {loading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
          Generate {target === "flow" ? "Flow" : "Automation"}
        </button>
      </form>

      {generated && (
        <div className="rounded-lg border border-border bg-card p-3 text-xs space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-foreground flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
              {generated.name}
            </span>
            <span className="text-[11px] text-emerald-400 font-medium">Ready to use</span>
          </div>
          <p className="text-muted-foreground">{generated.description}</p>
        </div>
      )}
    </div>
  );
}
