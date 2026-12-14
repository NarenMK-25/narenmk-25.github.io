import { useState } from "react";
import { Copy, ArrowUp, MapPin, Mail } from "lucide-react";
import { links } from "../hooks/usePage";
import { Brand, Social, Resume } from "../components/Common";
import { profile as p } from "../data/profile";
export function Contact() {
  const [status, set] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(p.email);
      set("Email copied");
    } catch {
      set("Select the address to copy it manually.");
    }
    setTimeout(() => set(""), 3000);
  }
  return (
    <>
      <section id="contact">
        <h2>Let's Build Something Meaningful.</h2>
        <div className="grid md:grid-cols-2 gap-10">
          <div>
            <div className="flex items-center gap-2">
              <a href={"mailto:" + p.email}>{p.email}</a>
              <button aria-label="Copy email" onClick={copy}>
                <Copy size={19} />
              </button>
            </div>
            <div role="status">{status}</div>
            <p className="flex items-center gap-2">
              <MapPin size={18} />
              {p.location}
            </p>
            <Social />
            <Resume />
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const data = new FormData(e.currentTarget);
              location.href =
                "mailto:" +
                p.email +
                "?subject=" +
                encodeURIComponent(String(data.get("Subject"))) +
                "&body=" +
                encodeURIComponent(
                  data.get("Message") +
                    "\n\n" +
                    data.get("Name") +
                    "\n" +
                    data.get("Email"),
                );
            }}
          >
            {["Name", "Email", "Subject", "Message"].map((label) => (
              <label key={label}>
                {label}
                {label === "Message" ? (
                  <textarea required name={label} maxLength={1200} />
                ) : (
                  <input
                    required
                    type={label === "Email" ? "email" : "text"}
                    name={label}
                    maxLength={120}
                  />
                )}
              </label>
            ))}
            <p>Opens your email app to review and send.</p>
            <button className="button main">
              Create email <Mail size={18} />
            </button>
          </form>
        </div>
      </section>
      <footer>
        <div className="flex justify-between items-center">
          <Brand />
          <Social />
          <a href="#home" aria-label="Back to top">
            <ArrowUp />
          </a>
        </div>
        <p>Built with curiosity, powered by continuous learning.</p>
        <div className="flex flex-wrap gap-x-6">
          {links.map((l) => (
            <a key={l} href={"#" + l.toLowerCase()}>
              {l}
            </a>
          ))}
        </div>
        <p>
          © {new Date().getFullYear()} {p.name} · Designed & Developed by{" "}
          {p.name}
        </p>
      </footer>
    </>
  );
}
