import { useEffect } from "react";

/* ------------------------------------------------------------- Tooltips
   One hand-drawn paper note serves every element with a data-tip attribute.
   It appears on hover (fine pointers) and on keyboard focus. */
export function useTooltips(): void {
  useEffect(() => {
    const note = document.createElement("div");
    note.className = "tip-note";
    note.setAttribute("role", "note");
    document.body.appendChild(note);

    const hide = () => note.classList.remove("is-visible");

    const show = (target: Element) => {
      const text = target.getAttribute("data-tip");
      if (!text) return;
      note.textContent = text;
      note.classList.add("is-visible");
      const rect = target.getBoundingClientRect();
      const width = note.offsetWidth;
      const height = note.offsetHeight;
      const center = rect.left + rect.width / 2;
      const left = Math.max(width / 2 + 8, Math.min(window.innerWidth - width / 2 - 8, center));
      const top = rect.top - height - 14;
      note.style.left = `${left}px`;
      note.style.top = `${Math.max(8, top)}px`;
    };

    const onOver = (event: Event) => {
      const target = (event.target as Element | null)?.closest?.("[data-tip]");
      if (target) show(target);
      else hide();
    };
    const onFocus = (event: FocusEvent) => {
      const target = (event.target as Element | null)?.closest?.("[data-tip]");
      if (target) show(target);
      else hide();
    };

    document.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("focusin", onFocus);
    document.addEventListener("focusout", hide);
    document.documentElement.addEventListener("pointerleave", hide);
    window.addEventListener("scroll", hide, { passive: true });

    return () => {
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("focusin", onFocus);
      document.removeEventListener("focusout", hide);
      document.documentElement.removeEventListener("pointerleave", hide);
      window.removeEventListener("scroll", hide);
      note.remove();
    };
  }, []);
}
