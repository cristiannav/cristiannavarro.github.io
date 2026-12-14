import { lazy, Suspense, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { sendContact } from "../lib/api";
import Loading from "../components/Loading";
import { useT } from "../i18n";

// three.js solo se descarga cuando se renderiza el globo, no en la carga inicial.
const EarthCanvas = lazy(() => import("../components/EarthCanvas"));

type Status = "idle" | "loading" | "success" | "error";

const field =
  "w-full rounded-2xl border border-white/15 bg-ink px-4 py-3.5 text-white placeholder:text-neutral-500 transition-colors hover:border-white/25 focus:border-accent";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const { t } = useT();
  const set = (k: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm({ ...form, [k]: e.target.value });

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      await sendContact(form);
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="panel-dark scroll-mt-24 py-12 sm:py-14 lg:py-16">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6">
          <h2
            id="contact-title"
            className="max-w-lg text-[clamp(2.25rem,4.5vw,3.75rem)] font-semibold leading-[1.04] tracking-tight"
          >
            {t.contact.title}
          </h2>
          <p className="mt-5 max-w-md text-lg font-light leading-relaxed text-neutral-400">{t.contact.intro}</p>

          <form onSubmit={handleSubmit} className="mt-10 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mb-2 block text-sm text-neutral-300">
                  {t.contact.name}
                </label>
                <input
                  id="contact-name"
                  name="name"
                  autoComplete="name"
                  required
                  minLength={2}
                  value={form.name}
                  onChange={set("name")}
                  className={field}
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="mb-2 block text-sm text-neutral-300">
                  {t.contact.email}
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  spellCheck={false}
                  required
                  value={form.email}
                  onChange={set("email")}
                  className={field}
                />
              </div>
            </div>
            <div>
              <label htmlFor="contact-message" className="mb-2 block text-sm text-neutral-300">
                {t.contact.message}
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                minLength={10}
                rows={5}
                value={form.message}
                onChange={set("message")}
                className={`${field} resize-y`}
              />
            </div>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button type="submit" disabled={status === "loading"} className="btn-primary">
                {status === "loading" ? t.contact.sending : t.contact.send}
              </button>
              <div aria-live="polite" className="min-h-6 text-sm">
                <AnimatePresence mode="wait">
                  {(status === "success" || status === "error") && (
                    <motion.p
                      key={status}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className={status === "success" ? "text-accent" : "text-red-400"}
                    >
                      {status === "success" ? t.contact.success : t.contact.error}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </form>
        </div>

        <div className="relative order-first h-[clamp(240px,min(85vw,75svh),460px)] overflow-hidden rounded-[1.75rem] bg-ink lg:order-none lg:col-span-6 lg:h-auto lg:min-h-[560px]">
          <Suspense fallback={<div className="relative h-full min-h-[inherit]"><Loading /></div>}>
            <EarthCanvas />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
