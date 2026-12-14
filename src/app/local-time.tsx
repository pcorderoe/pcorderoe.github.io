"use client";

import { useEffect, useState } from "react";

export default function LocalTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    let fmt: Intl.DateTimeFormat;
    try {
      fmt = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: "America/Santiago" });
    } catch {
      return;
    }
    const update = () => setTime(`${fmt.format(new Date())} local time`);
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);
  return <span>{time}</span>;
}
