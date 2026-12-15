"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Zero from "./zero";

type Place = "unread" | "following" | "archived" | "snoozed";
type Account = "home" | "work";
type Mail = { id: number; account: Account; from: string; subject: string; body: string; at: string; place: Place };

const MAIL: Mail[] = [
  { id: 1, account: "home", from: "Ana Rojas", subject: "Moving Wednesday's meeting", body: "Can we move the meeting to Thursday at 10:00? The design team can't make it on Wednesday.", at: "9:41", place: "unread" },
  { id: 2, account: "home", from: "Sample Bank", subject: "Your December statement", body: "Your statement is ready. You can find it in the documents section of your account.", at: "8:15", place: "unread" },
  { id: 3, account: "home", from: "Sample School", subject: "Year-end ceremony", body: "The ceremony starts at 18:30 in the main hall. Please arrive fifteen minutes early.", at: "Mon", place: "unread" },
  { id: 4, account: "home", from: "Sample Store", subject: "Your order is on its way", body: "Order 1042 left the warehouse today. It should arrive between Thursday and Friday.", at: "Fri", place: "following" },
  { id: 5, account: "work", from: "Web team", subject: "New site ready for review", body: "The test version is online. We need your comments on the home page before Friday.", at: "10:20", place: "unread" },
  { id: 6, account: "work", from: "Marcos Soto", subject: "Did you see the proposal?", body: "I sent it on Friday. Let me know what you think whenever you have a moment.", at: "Fri", place: "following" },
];

const ACTIONS = [
  { key: "e", label: "Archive" },
  { key: "s", label: "Follow" },
  { key: "z", label: "Snooze" },
  { key: "u", label: "Undo" },
] as const;

const pending = (m: Mail) => m.place === "unread" || m.place === "following";
const ordered = (mail: Mail[], account: Account) =>
  (["unread", "following"] as const).flatMap((place) => mail.filter((m) => m.account === account && m.place === place));

export default function InboxDemo() {
  const [mail, setMail] = useState(MAIL);
  const [past, setPast] = useState<Mail[][]>([]);
  const [account, setAccount] = useState<Account>("home");
  const [selected, setSelected] = useState(1);
  const [said, setSaid] = useState("");
  const box = useRef<HTMLDivElement>(null);

  const list = ordered(mail, account);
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
      if (back) {
        setAccount(back.account);
        setSelected(back.id);
      }
      setSaid("Undone");
      return;
    }
    if (!current) return;
    const place: Place = key === "e" ? "archived" : key === "z" ? "snoozed" : current.place === "following" ? "unread" : "following";
    const next = mail.map((m) => (m.id === current.id ? { ...m, place } : m));
    const left = ordered(next, account);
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
    setAccount("home");
    setSelected(1);
    setSaid("");
    box.current?.focus();
  };

  return (
    <div className="inbox" ref={box} tabIndex={0} role="group" aria-label="Simulator of Chillka's inbox" onKeyDown={onKeyDown}>
      <div className="term-bar" aria-hidden="true">
        <i />
        <i />
        <i />
        <span>Terminal</span>
      </div>
      <div className="term-line" aria-hidden="true">
        <span>~ $</span> chillka
      </div>
      <div className="inbox-tabs">
        {(["home", "work"] as const).map((a) => {
          const n = ordered(mail, a).length;
          return (
            <button key={a} type="button" className={a} aria-pressed={a === account} onClick={() => setAccount(a)}>
              {a}
              {n > 0 && ` ${n}`}
            </button>
          );
        })}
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
