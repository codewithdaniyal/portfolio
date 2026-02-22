"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import {
    Github,
    Linkedin,
    Mail,
    MapPin,
    Clock,
    ArrowRight,
    Loader2,
    CheckCircle,
    AlertCircle,
    Copy,
    Check,
} from "lucide-react";
import {
    SectionLabel,
    AnimatedText,
    GlassCard,
    GlowOrb,
    MagneticButton,
} from "@/components/ui";

// ─── Types ────────────────────────────────────────────────────────────────────
type SubmitState = "idle" | "loading" | "success" | "error";

interface FormValues {
    name: string;
    email: string;
    budget: string;
    message: string;
}

interface FormErrors {
    name?: string;
    email?: string;
    message?: string;
}

// ─── Email validation ─────────────────────────────────────────────────────────
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values: FormValues): FormErrors {
    const errors: FormErrors = {};
    if (!values.name || values.name.trim().length < 2)
        errors.name = "Name must be at least 2 characters.";
    if (!values.email || !EMAIL_RE.test(values.email))
        errors.email = "Please enter a valid email address.";
    if (!values.message || values.message.trim().length < 20)
        errors.message = "Please describe your project (min 20 characters).";
    return errors;
}

// ─── Shake animation ──────────────────────────────────────────────────────────
const shakeVariants: Variants = {
    shake: {
        x: [0, -8, 8, -6, 6, -4, 4, 0],
        transition: { duration: 0.45, ease: "easeInOut" as const },
    },
    still: { x: 0 },
};

// ─── Floating label input/textarea ───────────────────────────────────────────
function FloatingField({
    id,
    label,
    type = "text",
    value,
    onChange,
    error,
    shaking,
    rows,
    maxLength,
}: {
    id: string;
    label: string;
    type?: string;
    value: string;
    onChange: (v: string) => void;
    error?: string;
    shaking?: boolean;
    rows?: number;
    maxLength?: number;
}) {
    const [focused, setFocused] = useState(false);
    const lifted = focused || value.length > 0;
    const isTextarea = Boolean(rows);

    const fieldClass =
        "w-full pt-6 pb-2 bg-transparent outline-none text-white text-sm caret-[#F59E0B] resize-none transition-colors duration-200 placeholder:text-transparent";

    const borderClass = `h-[1px] w-full mt-0.5 transition-colors duration-300 ${error
        ? "bg-red-400"
        : focused
            ? "bg-[#F59E0B]"
            : "bg-[var(--glass-border)]"
        }`;

    return (
        <motion.div
      variants= { shakeVariants }
    animate = { shaking? "shake": "still" }
    className = "relative"
        >
        <div className="relative" >
            {/* Floating label */ }
            < label
    htmlFor = { id }
    className = "absolute left-0 pointer-events-none transition-all duration-200"
    style = {{
        top: lifted ? "2px" : "1.5rem",
            fontSize: lifted ? "0.65rem" : "0.875rem",
                color: lifted
                    ? error
                        ? "#f87171"
                        : focused
                            ? "#F59E0B"
                            : "#64748b"
                    : "#64748b",
                    letterSpacing: lifted ? "0.08em" : undefined,
                        textTransform: lifted ? "uppercase" : undefined,
                            fontFamily: lifted ? "var(--font-jetbrains-mono)" : undefined,
          }
}
        >
    { label }
    </label>

{
    isTextarea ? (
        <textarea
            id= { id }
            rows = { rows }
    value = { value }
    maxLength = { maxLength }
    onChange = {(e) => onChange(e.target.value)
}
onFocus = {() => setFocused(true)}
onBlur = {() => setFocused(false)}
className = { fieldClass }
placeholder = { label }
    />
        ) : (
    <input
            id= { id }
type = { type }
value = { value }
onChange = {(e) => onChange(e.target.value)}
onFocus = {() => setFocused(true)}
onBlur = {() => setFocused(false)}
className = { fieldClass }
placeholder = { label }
    />
        )}
</div>

{/* Underline */ }
<div className={ borderClass } />

{/* Error message */ }
<AnimatePresence>
    { error && (
        <motion.p
            initial={ { opacity: 0, y: -4 } }
animate = {{ opacity: 1, y: 0 }}
exit = {{ opacity: 0, y: -4 }}
transition = {{ duration: 0.2 }}
className = "text-red-400 text-xs mt-1.5"
    >
    { error }
    </motion.p>
        )}
</AnimatePresence>
    </motion.div>
  );
}

// ─── Contact Info Pill ────────────────────────────────────────────────────────
function InfoPill({
    icon,
    text,
    onClick,
    copied,
}: {
    icon: React.ReactNode;
    text: string;
    onClick?: () => void;
    copied?: boolean;
}) {
    return (
        <button
      onClick= { onClick }
    disabled = {!onClick
}
className = {`group flex items-center gap-3 px-5 py-3 rounded-xl border border-[var(--glass-border)] bg-[var(--bg-elevated)]/40 transition-all duration-200 text-left w-full ${onClick
    ? "hover:border-[#F59E0B]/30 hover:bg-[#F59E0B]/5 cursor-pointer"
    : "cursor-default"
    }`}
    >
    <span className="text-[#F59E0B] shrink-0" > { icon } </span>
        < span className = "text-sm text-slate-300 flex-1" > { text } </span>
{
    onClick && (
        <AnimatePresence mode="wait" >
        {
            copied?(
            <motion.span
              key="check"
              initial={{ scale: 0.5, opacity: 0 }
}
animate = {{ scale: 1, opacity: 1 }}
exit = {{ scale: 0.5, opacity: 0 }}
className = "text-emerald-400 shrink-0"
    >
    <Check className="w-3.5 h-3.5" />
        </motion.span>
          ) : (
    <motion.span
              key= "copy"
initial = {{ scale: 0.5, opacity: 0 }}
animate = {{ scale: 1, opacity: 1 }}
exit = {{ scale: 0.5, opacity: 0 }}
className = "text-slate-600 group-hover:text-slate-400 shrink-0 transition-colors"
    >
    <Copy className="w-3.5 h-3.5" />
        </motion.span>
          )}
</AnimatePresence>
      )}
</button>
  );
}

// ─── Contact Section ──────────────────────────────────────────────────────────
export function Contact() {
    // Form state
    const [values, setValues] = useState<FormValues>({
        name: "",
        email: "",
        budget: "",
        message: "",
    });
    const [errors, setErrors] = useState<FormErrors>({});
    const [submitState, setSubmitState] = useState<SubmitState>("idle");
    const [shaking, setShaking] = useState(false);
    const [formFocused, setFormFocused] = useState(false);
    const [copied, setCopied] = useState(false);
    const charCount = values.message.length;
    const formRef = useRef<HTMLFormElement>(null);

    const set = (key: keyof FormValues) => (v: string) => {
        setValues((prev) => ({ ...prev, [key]: v }));
        if (errors[key as keyof FormErrors]) {
            setErrors((prev) => ({ ...prev, [key]: undefined }));
        }
    };

    const handleCopyEmail = async () => {
        try {
            await navigator.clipboard.writeText("daniyalahmed@email.com");
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            // fallback — do nothing
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const errs = validate(values);
        if (Object.keys(errs).length > 0) {
            setErrors(errs);
            setShaking(true);
            setTimeout(() => setShaking(false), 500);
            return;
        }

        setSubmitState("loading");
        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(values),
            });
            if (!res.ok) throw new Error("Server error");
            setSubmitState("success");
        } catch {
            setSubmitState("error");
        }
    };

    return (
        <section
      id= "contact"
    className = "relative py-32 px-6 md:px-12 lg:px-24 bg-[var(--bg-base)] overflow-hidden"
        >
        {/* Background orbs */ }
        < div className = "absolute inset-0 pointer-events-none" >
            <GlowOrb color="amber" size = { 600} opacity = { 0.07} className = "bottom-[-10%] right-[-5%]" />
                <GlowOrb color="blue" size = { 500} opacity = { 0.04} className = "top-[-10%] left-[-10%]" />
                    </div>

    {/* Ambient number */ }
    <div
        className="absolute bottom-0 right-0 text-[20vw] font-black text-white opacity-[0.02] select-none pointer-events-none leading-none translate-y-[15%] translate-x-[5%]"
    style = {{ fontFamily: "var(--font-jetbrains-mono)" }
}
      >
        04
    </div>

    < div className = "w-full max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-start" >

        {/* ── Left Column ───────────────────────────────────────── */ }
        < motion.div
initial = {{ opacity: 0, x: -40 }}
whileInView = {{ opacity: 1, x: 0 }}
viewport = {{ once: true, margin: "-80px" }}
transition = {{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
className = "flex flex-col gap-8"
    >
    <div>
    <SectionLabel className="mb-6" > Get In Touch </SectionLabel>

        < h2
className = "text-[clamp(2rem,4vw,3.5rem)] font-bold text-white leading-[1.1] mb-6 flex flex-col items-start"
style = {{ fontFamily: "var(--font-dm-sans)" }}
            >
    <AnimatedText text="Let's build something" delay = { 0.1} />
        <span
                className="text-[#F59E0B] italic font-normal tracking-wide mt-1"
style = {{ fontFamily: "var(--font-instrument)" }}
              >
    <AnimatedText text="extraordinary." delay = { 0.3} />
        </span>
        </h2>

        < p className = "text-slate-400 leading-relaxed text-base md:text-lg max-w-md" >
            Have a project in mind ? I & apos;d love to hear about it.Send me a message
              and I & apos;ll get back to you within 24 hours.
            </p>
    </div>

{/* Contact info pills */ }
<div className="flex flex-col gap-3" >
    <InfoPill
              icon={ <Mail className="w-4 h-4" />}
text = "daniyalahmed@email.com"
onClick = { handleCopyEmail }
copied = { copied }
    />
    <InfoPill
              icon={ <MapPin className="w-4 h-4" />}
text = "Karachi, Pakistan — Available Remotely"
    />
    <InfoPill
              icon={ <Clock className="w-4 h-4" />}
text = "Response Time: Within 24 hours"
    />
    </div>

{/* Social row */ }
<div className="flex items-center gap-3" >
    <MagneticButton>
    <a
                href="https://github.com"
target = "_blank"
rel = "noopener noreferrer"
className = "inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[var(--glass-border)] text-slate-300 text-sm font-medium hover:border-[#F59E0B]/40 hover:text-white hover:bg-[#F59E0B]/5 transition-all duration-200"
    >
    <Github className="w-4 h-4" />
        GitHub
        </a>
        </MagneticButton>

        < MagneticButton >
        <a
                href="https://linkedin.com"
target = "_blank"
rel = "noopener noreferrer"
className = "inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[var(--glass-border)] text-slate-300 text-sm font-medium hover:border-[#F59E0B]/40 hover:text-white hover:bg-[#F59E0B]/5 transition-all duration-200"
    >
    <Linkedin className="w-4 h-4" />
        LinkedIn
        </a>
        </MagneticButton>
        </div>
        </motion.div>

{/* ── Right Column — Form ───────────────────────────────── */ }
<motion.div
          initial={ { opacity: 0, x: 40 } }
whileInView = {{ opacity: 1, x: 0 }}
viewport = {{ once: true, margin: "-80px" }}
transition = {{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
    <GlassCard
            className="p-8 rounded-2xl border border-[var(--glass-border)] bg-[var(--bg-elevated)]/30 relative overflow-hidden transition-shadow duration-300"
style = {
    formFocused
    ? {
    boxShadow:
    "0 8px 40px rgba(245,158,11,0.08), 0 1px 0 rgba(245,158,11,0.15)",
                  }
                : { }
            }
          >
    {/* Top accent line */ }
    < div className = "absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#F59E0B]/60 via-[#FCD34D]/30 to-transparent" />

        <form
              ref={ formRef }
onSubmit = { handleSubmit }
onFocusCapture = {() => setFormFocused(true)}
onBlurCapture = {() => setFormFocused(false)}
className = "flex flex-col gap-7"
noValidate
    >
    {/* Name */ }
    < FloatingField
id = "contact-name"
label = "Your Name"
value = { values.name }
onChange = { set("name") }
error = { errors.name }
shaking = { shaking && !!errors.name}
              />

{/* Email */ }
<FloatingField
                id="contact-email"
label = "Email Address"
type = "email"
value = { values.email }
onChange = { set("email") }
error = { errors.email }
shaking = { shaking && !!errors.email}
              />

{/* Budget — custom select */ }
<div className="relative" >
    <div className="flex items-center justify-between mb-0.5" >
        <label
                    htmlFor="contact-budget"
className = "text-[0.65rem] uppercase tracking-[0.08em] text-slate-500"
style = {{ fontFamily: "var(--font-jetbrains-mono)" }}
                  >
    Budget Range
        </label>
        < span className = "text-[0.65rem] text-slate-500" > Optional </span>
            </div>
            < select
id = "contact-budget"
value = { values.budget }
onChange = {(e) => set("budget")(e.target.value)}
className = "w-full bg-transparent border-0 border-b border-[var(--glass-border)] text-sm text-white pb-2 pt-1 outline-none appearance-none cursor-pointer focus:border-[#F59E0B] transition-colors duration-300"
style = {{ fontFamily: "var(--font-dm-sans)" }}
                >
    <option value="" className = "bg-[#13181F] text-slate-400" >
        Select a range...
</option>
{
    ["< $500", "$500 - $1,500", "$1,500 - $5,000", "$5,000+", "Let's Discuss"].map(
        (opt) => (
            <option key= { opt } value = { opt } className = "bg-[#13181F] text-white" >
            { opt }
            </option>
    )
                  )
}
</select>
    </div>

{/* Project details */ }
<div>
    <FloatingField
                  id="contact-message"
label = "Project Details"
value = { values.message }
onChange = { set("message") }
error = { errors.message }
shaking = { shaking && !!errors.message}
rows = { 5}
maxLength = { 500}
    />
    <p
                  className="text-right text-[0.65rem] text-slate-500 mt-1"
style = {{ fontFamily: "var(--font-jetbrains-mono)" }}
                >
    { charCount } / 500
    </p>
    </div>

{/* Submit button */ }
<MagneticButton className="w-full" >
    <button
                  type="submit"
disabled = { submitState === "loading" || submitState === "success"}
className = {`w-full py-4 rounded-xl font-semibold text-sm transition-all duration-300 overflow-hidden relative ${submitState === "success"
    ? "bg-emerald-500/20 border border-emerald-500/40 text-emerald-400"
    : submitState === "error"
        ? "bg-red-500/20 border border-red-500/40 text-red-400"
        : "bg-[#F59E0B] text-black hover:brightness-110 shadow-[0_0_20px_rgba(245,158,11,0.3)]"
    }`}
style = {{ fontFamily: "var(--font-dm-sans)" }}
                >
    <AnimatePresence mode="wait" >
        { submitState === "idle" && (
            <motion.span
                        key="idle"
initial = {{ opacity: 0, y: 8 }}
animate = {{ opacity: 1, y: 0 }}
exit = {{ opacity: 0, y: -8 }}
transition = {{ duration: 0.2 }}
className = "flex items-center justify-center gap-2"
    >
    Send Message
        < ArrowRight className = "w-4 h-4" />
            </motion.span>
                    )}
{
    submitState === "loading" && (
        <motion.span
                        key="loading"
    initial = {{ opacity: 0, y: 8 }
}
animate = {{ opacity: 1, y: 0 }}
exit = {{ opacity: 0, y: -8 }}
transition = {{ duration: 0.2 }}
className = "flex items-center justify-center gap-2"
    >
    <Loader2 className="w-4 h-4 animate-spin" />
        Sending...
</motion.span>
                    )}
{
    submitState === "success" && (
        <motion.span
                        key="success"
    initial = {{ opacity: 0, y: 8 }
}
animate = {{ opacity: 1, y: 0 }}
exit = {{ opacity: 0, y: -8 }}
transition = {{ duration: 0.2 }}
className = "flex items-center justify-center gap-2"
    >
    <CheckCircle className="w-4 h-4" />
        Message Sent! I & apos;ll reply within 24hrs
            </motion.span>
                    )}
{
    submitState === "error" && (
        <motion.span
                        key="error"
    initial = {{ opacity: 0, y: 8 }
}
animate = {{ opacity: 1, y: 0 }}
exit = {{ opacity: 0, y: -8 }}
transition = {{ duration: 0.2 }}
className = "flex items-center justify-center gap-2 cursor-pointer"
onClick = {() => setSubmitState("idle")}
                      >
    <AlertCircle className="w-4 h-4" />
        Something went wrong.Please try again.
                      </motion.span>
                    )}
</AnimatePresence>
    </button>
    </MagneticButton>
    </form>
    </GlassCard>
    </motion.div>

    </div>
    </section>
  );
}
