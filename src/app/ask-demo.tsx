"use client";

import { useEffect, useRef, useState } from "react";
import Logo from "./logo";

const EXAMPLES: [string, string[]][] = [
  ["Our app goes down every Friday night.", ["Architecture review", "Observability", "Load testing"]],
  ["We need a mobile app in three months.", ["Scope the MVP", "React Native", "One shared API"]],
  ["Our legacy system can't keep up anymore.", ["Modular migration", "Zero downtime"]],
  ["My team ships slowly and with bugs.", ["Code review culture", "CI/CD", "Clear ownership"]],
];

export default function AskDemo() {
  const [text, setText] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [shown, setShown] = useState(0);
  const [thinking, setThinking] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setText(EXAMPLES[0][0]);
      setTags(EXAMPLES[0][1]);
      setShown(EXAMPLES[0][1].length);
      return;
    }

    let visible = true;
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout>;
    const wait = (ms: number, fn: () => void) => {
      timer = setTimeout(() => {
        if (cancelled) return;
        if (visible && !document.hidden) fn();
        else wait(400, fn);
      }, ms);
    };

    let observer: IntersectionObserver | undefined;
    if (typeof IntersectionObserver !== "undefined" && ref.current) {
      observer = new IntersectionObserver((e) => {
        visible = e[0].isIntersecting;
      });
      observer.observe(ref.current);
    }

    let i = 0;
    const type = (n: number) => {
      const t = EXAMPLES[i][0];
      setText(t.slice(0, n));
      if (n < t.length) wait(38, () => type(n + 1));
      else wait(350, submit);
    };
    const submit = () => {
      setThinking(true);
      setTags([]);
      setShown(0);
      wait(450, () => {
        setThinking(false);
        const next = EXAMPLES[i][1];
        setTags(next);
        next.forEach((_, k) => wait(80 + k * 140, () => setShown((s) => Math.max(s, k + 1))));
        wait(2800, () => {
          i = (i + 1) % EXAMPLES.length;
          setText("");
          type(0);
        });
      });
    };
    type(0);

    return () => {
      cancelled = true;
      clearTimeout(timer);
      observer?.disconnect();
    };
  }, []);

  return (
    <div className="hero-ask">
      <div className={`ask${thinking ? " thinking" : ""}`} ref={ref} aria-hidden="true">
        <div className="ask-q">
          <div className="q-text">
            <span>{text}</span>
            <span className="caret" />
          </div>
          <div className={`send${thinking ? " go" : ""}`}>
            <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
          </div>
        </div>
        <div className="ask-a">
          <div className="who">
            <Logo />
            How I&apos;d approach it
          </div>
          <div className="tags">
            {tags.map((t, k) => (
              <span key={t} className={`tag${k < shown ? " on" : ""}`}>
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
      <p className="sr-only">
        Examples of problems I solve: unstable apps under load, shipping a mobile app on a deadline,
        migrating legacy systems, and helping teams ship faster.
      </p>
    </div>
  );
}
