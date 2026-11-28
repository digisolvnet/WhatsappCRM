"use client";

import { useState } from "react";
import { MarketingNavbar } from "@/components/marketing/navbar";
import { MarketingFooter } from "@/components/marketing/footer";
import { Copy, Check, MessageCircle, Sparkles, Code2 } from "lucide-react";
import { toast } from "sonner";

export default function WidgetGeneratorPage() {
  const [phone, setPhone] = useState("919876543210");
  const [brandName, setBrandName] = useState("DIGISOLVNET Support");
  const [welcomeMsg, setWelcomeMsg] = useState("Hi there! How can we help you today?");
  const [buttonText, setButtonText] = useState("Chat with us");
  const [brandColor, setBrandColor] = useState("#10b981");
  const [position, setPosition] = useState<"right" | "left">("right");
  const [copied, setCopied] = useState(false);

  const cleanPhone = phone.replace(/[^\d]/g, "");
  const waUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(welcomeMsg)}`;

  const embedCode = `<!-- DIGISOLVNET WhatsApp Chat Widget -->
<script>
(function(){
  var btn = document.createElement('a');
  btn.href = '${waUrl}';
  btn.target = '_blank';
  btn.rel = 'noopener noreferrer';
  btn.innerText = '💬 ${buttonText.replace(/'/g, "\\'")}';
  btn.style.cssText = 'position:fixed;bottom:20px;${position}:20px;z-index:99999;background:${brandColor};color:#fff;padding:12px 20px;border-radius:9999px;font-family:sans-serif;font-size:14px;font-weight:600;text-decoration:none;box-shadow:0 8px 24px rgba(0,0,0,0.2);';
  document.body.appendChild(btn);
})();
</script>`;

  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(embedCode);
      setCopied(true);
      toast.success("Widget embed code copied!");
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground antialiased">
      <MarketingNavbar />
      <main className="flex-1 py-12 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-500 mb-3">
              <Sparkles className="h-3.5 w-3.5" />
              Free Tool • No Sign-up Required
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              Free WhatsApp Chat Widget Generator
            </h1>
            <p className="mt-3 text-sm sm:text-base text-muted-foreground">
              Create a custom floating WhatsApp chat button for your website in 30 seconds. Works with WordPress, Shopify, Wix, and custom HTML.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 items-start">
            {/* Configuration Form */}
            <div className="rounded-2xl border border-border bg-card p-6 space-y-5 shadow-sm">
              <h2 className="text-lg font-bold text-foreground">1. Customize Your Widget</h2>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">
                  WhatsApp Number (with country code, no +)
                </label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="919876543210"
                  className="w-full rounded-lg border border-border bg-muted/50 px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">Brand Name</label>
                  <input
                    type="text"
                    value={brandName}
                    onChange={(e) => setBrandName(e.target.value)}
                    className="w-full rounded-lg border border-border bg-muted/50 px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">Button Text</label>
                  <input
                    type="text"
                    value={buttonText}
                    onChange={(e) => setButtonText(e.target.value)}
                    className="w-full rounded-lg border border-border bg-muted/50 px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">
                  Pre-filled Welcome Message
                </label>
                <textarea
                  rows={2}
                  value={welcomeMsg}
                  onChange={(e) => setWelcomeMsg(e.target.value)}
                  className="w-full rounded-lg border border-border bg-muted/50 px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">Brand Color</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={brandColor}
                      onChange={(e) => setBrandColor(e.target.value)}
                      className="h-9 w-12 rounded border border-border bg-transparent cursor-pointer"
                    />
                    <input
                      type="text"
                      value={brandColor}
                      onChange={(e) => setBrandColor(e.target.value)}
                      className="flex-1 rounded-lg border border-border bg-muted/50 px-3 py-2 text-xs font-mono text-foreground"
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">Position</label>
                  <div className="grid grid-cols-2 gap-2">
                    {(["right", "left"] as const).map((pos) => (
                      <button
                        key={pos}
                        type="button"
                        onClick={() => setPosition(pos)}
                        className={`rounded-lg py-2 text-xs font-semibold capitalize border transition-colors ${
                          position === pos
                            ? "border-emerald-500 bg-emerald-500/15 text-emerald-500"
                            : "border-border bg-muted/40 text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        Bottom {pos}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Live Preview & Embed Code */}
            <div className="space-y-6">
              <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <h2 className="text-lg font-bold text-foreground mb-4">2. Live Preview</h2>
                <div className="relative h-56 rounded-xl border border-border bg-muted/30 p-4 overflow-hidden flex items-center justify-center">
                  <p className="text-xs text-muted-foreground">
                    Your website preview ({brandName})
                  </p>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ backgroundColor: brandColor }}
                    className={`absolute bottom-4 ${
                      position === "right" ? "right-4" : "left-4"
                    } inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold text-white shadow-lg transition-transform hover:scale-105`}
                  >
                    <MessageCircle className="h-4 w-4" />
                    {buttonText}
                  </a>
                </div>
              </div>

              <div className="rounded-2xl border border-border bg-card p-6 shadow-sm space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                    <Code2 className="h-4 w-4 text-emerald-500" />
                    3. Copy & Paste Before &lt;/body&gt;
                  </h2>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-600 transition-colors"
                  >
                    {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    {copied ? "Copied!" : "Copy Code"}
                  </button>
                </div>
                <pre className="rounded-xl border border-border bg-muted/60 p-3 text-[11px] font-mono text-muted-foreground overflow-x-auto">
                  {embedCode}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </main>
      <MarketingFooter />
    </div>
  );
}
