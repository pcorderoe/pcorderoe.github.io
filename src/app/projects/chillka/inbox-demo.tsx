"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Zero from "./zero";

type Place = "unread" | "following" | "archived" | "snoozed";
type Mail = { id: number; from: string; subject: string; body: string; at: string; place: Place };

const MAIL: Mail[] = [
  { id: 1, from: "Ana Rojas", subject: "Moving Wednesday's meeting", body: "Can we move the meeting to Thursday at 10:00? The design team can't make it on Wednesday.", at: "9:41", place: "unread" },
  { id: 2, from: "Sample Bank", subject: "Your December statement", body: "Your statement is ready. You can find it in the documents section of your account.", at: "8:15", place: "unread" },
  { id: 3, from: "Sample School", subject: "Year-end ceremony", body: "The ceremony starts at 18:30 in the main hall. Please arrive fifteen minutes early.", at: "Mon", place: "unread" },
  { id: 4, from: "Marcos Soto", subject: "Did you see the proposal?", body: "I sent it on Friday. Let me know what you think whenever you have a moment.", at: "Fri", place: "following" },
];

const ACTIONS = [
  { key: "e", label: "Archive" },
  { key: "s", label: "Follow" },
  { key: "z", label: "Snooze" },
  { key: "u", label: "Undo" },
] as const;

const pending = (m: Mail) => m.place === "unread" || m.place === "following";
const ordered = (mail: Mail[]) => [...mail.filter((m) => m.place === "unread"), ...mail.filter((m) => m.place === "following")];

export default function InboxDemo() {
  const [mail, setMail] = useState(MAIL);
  const [past, setPast] = useState<Mail[][]>([]);
  const [selected, setSelected] = useState(1);
  const [said, setSaid] = useState("");
  const box = useRef<HTMLDivElement>(null);

  const list = ordered(mail);
  const index = Math.max(0, list.findIndex((m) => m.id === selected));
  const current = list[index];

  const move = (d: number) => {
    const next = list[Math.min(list.length - 1, Math.max(0, index + d))];
    if (next) setSelected(next.id);
  };

  const act = (key: string) => {
    if (key === "u") {
      const last = past[past.length - 1];
      if (!last) return;
      const back = last.find((m) => pending(m) && m.place !== mail.find((x) => x.id === m.id)?.place);
      setMail(last);
      setPast(past.slice(0, -1));
      if (back) setSelected(back.id);
      setSaid("Undone");
      return;
    }
    if (!current) return;
    const place: Place = key === "e" ? "archived" : key === "z" ? "snoozed" : current.place === "following" ? "unread" : "following";
    const next = mail.map((m) => (m.id === current.id ? { ...m, place } : m));
    const left = ordered(next);
    setPast([...past, mail]);
    setMail(next);
    setSelected((left[index] ?? left[left.length - 1])?.id ?? 0);
    setSaid({ archived: "Archived", snoozed: "Back tomorrow at 8:00", following: "Following", unread: "No longer following" }[place]);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key.toLowerCase();
    if (k === "j" || k === "arrowdown") move(1);
    else if (k === "k" || k === "arrowup") move(-1);
    else if (ACTIONS.some((a) => a.key === k)) act(k);
    else return;
    e.preventDefault();
  };

  const restart = () => {
    setMail(MAIL);
    setPast([]);
    setSelected(1);
    setSaid("");
    box.current?.focus();
  };

  return (
    <div className="inbox" ref={box} tabIndex={0} role="group" aria-label="Interactive sample of Chillka's inbox" onKeyDown={onKeyDown}>
      <div className="inbox-tabs">
        <b>home{list.length > 0 && ` ${list.length}`}</b>
        <span className="t2">work 6</span>
        <span className="t3">club</span>
      </div>
      {current ? (
        <div className="inbox-panes">
          <div className="inbox-list">
            {(["unread", "following"] as const).map((place) => {
              const group = list.filter((m) => m.place === place);
              return (
                group.length > 0 && (
                  <div key={place}>
                    <div className={`inbox-title ${place}`}>
                      <span>{place === "unread" ? "Unread" : "Following"}</span>
                      <span>{group.length}</span>
                    </div>
                    {group.map((m) => (
                      <button key={m.id} type="button" tabIndex={-1} className={`mail ${place}`} aria-pressed={m.id === current.id} onClick={() => setSelected(m.id)}>
                        <i aria-hidden="true">{place === "unread" ? "●" : "★"}</i>
                        <span className="from">{m.from}</span>
                        <span className="at">{m.at}</span>
                        <span className="subject">{m.subject}</span>
                      </button>
                    ))}
                  </div>
                )
              );
            })}
          </div>
          <div className="inbox-read">
            <strong>{current.subject}</strong>
            <span>{current.from}</span>
            <p>{current.body}</p>
          </div>
        </div>
      ) : (
        <div className="inbox-zero">
          <Zero />
          <strong>Nothing pending</strong>
          <button type="button" onClick={restart}>
            Start over
          </button>
        </div>
      )}
      <div className="inbox-keys">
        {ACTIONS.map((a) => (
          <button key={a.key} type="button" onClick={() => act(a.key)} disabled={a.key === "u" ? !past.length : !current}>
            <kbd>{a.key}</kbd> {a.label}
          </button>
        ))}
        <span className="said" role="status">{said}</span>
      </div>
    </div>
  );
}
