import { useState } from "react";
import { Mail, ArrowRight, Check } from "lucide-react";
import Container from "../ui/Container";
import DotsLoader from "../ui/DotsLoader";
import { postJson } from "../../lib/postJson";
import "./Newsletter.css";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Newsletter() {
  const [email, setEmail] = useState("");
  // idle | submitting | error | failed | already | success
  const [status, setStatus] = useState("idle");
  const [failMessage, setFailMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!EMAIL_RE.test(email)) {
      setStatus("error");
      return;
    }
    setStatus("submitting");
    try {
      const data = await postJson("/api/newsletter", { email });
      setStatus(data.alreadySubscribed ? "already" : "success");
      setEmail("");
    } catch (err) {
      setFailMessage(err.message);
      setStatus("failed");
    }
  };

  const isSubmitting = status === "submitting";

  return (
    <section className="newsletter section" aria-labelledby="news-title">
      <Container>
        <div className="newsletter__card">
          <div className="newsletter__intro">
            <span className="newsletter__icon" aria-hidden="true">
              <Mail size={22} />
            </span>
            <div>
              <h2 id="news-title" className="newsletter__title">
                Get updates with OneOS
              </h2>
              <p className="newsletter__text">
                New features, tips and inspiration in your inbox.
              </p>
            </div>
          </div>

          <form className="newsletter__form" onSubmit={handleSubmit} noValidate>
            <div className="newsletter__field">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="Enter your email"
                className="newsletter__input"
                value={email}
                disabled={isSubmitting}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== "idle") setStatus("idle");
                }}
                aria-invalid={status === "error"}
              />
              <button
                type="submit"
                className="newsletter__submit"
                aria-label="Subscribe"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <DotsLoader />
                ) : status === "success" || status === "already" ? (
                  <Check size={18} />
                ) : (
                  <ArrowRight size={18} />
                )}
              </button>
            </div>

            <p
              className={`newsletter__msg newsletter__msg--${
                status === "failed" ? "error" : status === "already" ? "success" : status
              }`}
              role="status"
              aria-live="polite"
            >
              {status === "idle" && "No spam. Unsubscribe anytime."}
              {status === "submitting" && "Subscribing…"}
              {status === "error" && "Please enter a valid email address."}
              {status === "failed" && failMessage}
              {status === "already" && "You're already subscribed — thanks for being here!"}
              {status === "success" && "You're on the list. Thanks for joining!"}
            </p>
          </form>
        </div>
      </Container>
    </section>
  );
}
