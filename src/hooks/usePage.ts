import { useEffect, useState } from "react";
export const links = [
  "Home",
  "About",
  "Experience",
  "Projects",
  "Leadership",
  "Credentials",
  "Contact",
];
export function usePage() {
  const [active, setActive] = useState("Home"),
    [dark, setDark] = useState(
      document.documentElement.classList.contains("dark"),
    );
  useEffect(() => {
    function update() {
      const distance = document.documentElement.scrollHeight - innerHeight;
      document.documentElement.style.setProperty(
        "--progress",
        String(scrollY / distance),
      );
      setActive(
        scrollY >= distance - 2
          ? "Contact"
          : links
              .filter(
                (t) =>
                  (document
                    .getElementById(t.toLowerCase())
                    ?.getBoundingClientRect().top ?? Infinity) <=
                  innerHeight * 0.32,
              )
              .pop() || "Home",
      );
      document
        .querySelector("header")
        ?.classList.toggle("scrolled", scrollY > 40);
    }
    update();
    window.addEventListener("scroll", update);
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  function toggle() {
    document.documentElement.classList.toggle("dark", !dark);
    setDark(!dark);
    try {
      localStorage.setItem("theme", dark ? "light" : "dark");
    } catch {
      /* private storage */
    }
  }
  return { active, dark, toggle };
}
