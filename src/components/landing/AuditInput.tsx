import { useState, type ChangeEvent, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Globe, Mail, Sparkles } from "lucide-react";
import { submitAudit } from "@/api/audit";

const options = [
  { id: "high-ticket", label: "My High-Ticket Sales", icon: "💎" },
  { id: "products", label: "My Best-Selling Products", icon: "📦" },
  { id: "services", label: "My Services", icon: "⚙️" },
];

export function AuditInput() {
  const [domain, setDomain] = useState("");
  const [email, setEmail] = useState("");
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!domain.trim() || !email.trim()) {
      return;
    }

    setIsSubmitting(true);
    try {
      await submitAudit({
        fullName: "Landing Audit Lead",
        websiteUrl: domain.trim(),
        contactEmail: email.trim(),
      });

      setDomain("");
      setEmail("");
      alert("Thanks! Your audit request was sent.");
    } catch (error) {
      console.error(error);
      alert(error instanceof Error ? error.message : "Failed to submit. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4 sm:px-0">
      <div className="relative">
        <div className="poster-card rounded-2xl p-5 sm:p-6 md:p-8 bg-card">
          <div className="sticker-card bg-[hsl(var(--glaze-pink))] text-xs font-semibold px-3 py-1 absolute -top-4 right-6 rotate-2">
            Run Scan →
          </div>

          <form className="relative z-10" onSubmit={handleSubmit}>
            <div className="flex items-center gap-2 text-xs font-medium text-foreground mb-4">
              <Sparkles size={24} />
              <span>Can AI see your business?</span>
            </div>

            <div className="relative mb-5 sm:mb-6">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-secondary">
                <Globe size={18} />
              </div>
              <input
                type="text"
                value={domain}
                onChange={(event: ChangeEvent<HTMLInputElement>) => setDomain(event.target.value)}
                placeholder="https://your-business.com"
                className="w-full h-12 sm:h-14 pl-12 pr-4 bg-background border-2 border-border rounded-xl text-foreground placeholder:text-[hsl(var(--ink-secondary))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--glow-green))] transition-all text-sm sm:text-base"
                required
              />
            </div>

            <div className="relative mb-5 sm:mb-6">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-secondary">
                <Mail size={18} />
              </div>
              <input
                type="email"
                value={email}
                onChange={(event: ChangeEvent<HTMLInputElement>) => setEmail(event.target.value)}
                placeholder="you@business.com"
                className="w-full h-12 sm:h-14 pl-12 pr-4 bg-background border-2 border-border rounded-xl text-foreground placeholder:text-[hsl(var(--ink-secondary))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--glow-green))] transition-all text-sm sm:text-base"
                required
              />
            </div>

            <Button
              type="submit"
              variant="hero"
              size="xl"
              disabled={isSubmitting}
              className="w-full group min-h-[56px] sm:min-h-[48px]"
            >
              <span>Audit My AI Sales Potential</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Button>

            <p className="text-xs text-ink-secondary text-center mt-4">
              {/* Built on modern infrastructure for instant analysis. No credit card required. */}
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
