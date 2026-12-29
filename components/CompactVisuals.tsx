"use client";

import { Check } from "lucide-react";
import type { VisualKind } from "@/lib/content";
import { StarBurst } from "./icons";

function FinanceVisual() {
  const bars = [36, 54, 42, 66, 50, 80, 62, 92];
  return (
    <div className="pv-inner pv-fin-inner">
      <span className="pv-orb pv-orb-a" />
      <span className="pv-orb pv-orb-b" />
      <div className="pv-fin-card">
        <div className="pv-fin-top">
          <span>Total balance</span>
          <span className="pv-fin-ic">£</span>
        </div>
        <strong>EGP 24,850</strong>
        <small>▲ +12.4% this month</small>
        <div className="pv-fin-chart">
          {bars.map((h, i) => (
            <i key={i} style={{ height: `${h}%` }} className={i === bars.length - 1 ? "is-hot" : ""} />
          ))}
        </div>
      </div>
      <div className="pv-fin-pill pv-fin-pill-a">
        <span className="pv-fin-pill-ic">+</span>
        <span>
          <b>EGP 3,200</b>
          <small>Salary</small>
        </span>
      </div>
      <div className="pv-fin-pill pv-fin-pill-b">
        <span className="pv-fin-pill-ic ic-violet">
          <Check size={12} />
        </span>
        <span>
          <b>Hive</b>
          <small>offline-first</small>
        </span>
      </div>
    </div>
  );
}

function ChatVisual() {
  return (
    <div className="pv-inner pv-chat-inner">
      <span className="pv-orb pv-orb-a" />
      <div className="pv-chat-top">
        <span className="pv-chat-av">H</span>
        <span className="pv-chat-who">
          <b>Chit Chat</b>
          <small>
            <i className="dot-live" /> 2 online
          </small>
        </span>
        <span className="pv-chat-call">⋯</span>
      </div>
      <div className="pv-chat-bubble pv-chat-b1">
        Yalla, the API is live 🚀<small>09:41</small>
      </div>
      <div className="pv-chat-bubble pv-chat-b2">
        Joining now ✅<small>09:42</small>
      </div>
      <div className="pv-chat-bubble pv-chat-b3">
        <i />
        <i />
        <i />
      </div>
      <div className="pv-chat-input">
        <span>Message…</span>
        <b>➤</b>
      </div>
    </div>
  );
}

function EcommerceVisual() {
  return (
    <div className="pv-inner pv-shop-inner">
      <span className="pv-orb pv-orb-a" />
      <span className="pv-orb pv-orb-b" />
      <div className="pv-shop-card">
        <div className="pv-shop-art">
          <span className="pv-shop-emoji">👟</span>
          <span className="pv-shop-new">NEW</span>
        </div>
        <div className="pv-shop-info">
          <small>Lifestyle · Unisex</small>
          <b>Air Runner</b>
          <span>EGP 1,249</span>
        </div>
      </div>
      <div className="pv-shop-chip pv-shop-chip-a">🛒 3 items</div>
      <div className="pv-shop-chip pv-shop-chip-b">
        Checkout <span>→</span>
      </div>
      <div className="pv-shop-stars">
        <StarBurst />
        <StarBurst />
        <StarBurst />
      </div>
    </div>
  );
}

function QuranVisual() {
  return (
    <div className="pv-inner pv-quran-inner">
      <span className="pv-quran-glow" />
      <span className="pv-quran-star s1">✦</span>
      <span className="pv-quran-star s2">✦</span>
      <span className="pv-quran-star s3">✦</span>
      <div className="pv-quran-arch">
        <span className="pv-quran-orn" />
        <strong>القرآن الكريم</strong>
        <small>اقرأ · تدبّر · احفظ</small>
      </div>
      <div className="pv-quran-progress">
        <span>ورد اليوم</span>
        <i>
          <b />
        </i>
        <strong>12 / 20</strong>
      </div>
    </div>
  );
}

function TodoVisual() {
  const todos = [
    { label: "Ship portfolio", done: true },
    { label: "Review PR #42", done: true },
    { label: "Write widget tests", done: true },
    { label: "Plan next sprint", done: false },
  ];
  return (
    <div className="pv-inner pv-todo-inner">
      <span className="pv-orb pv-orb-a" />
      <div className="pv-todo-card">
        <div className="pv-todo-head">
          <b>Today</b>
          <span>3 / 4 done</span>
        </div>
        {todos.map((t) => (
          <div className={`pv-todo-row ${t.done ? "is-done" : ""}`} key={t.label}>
            <span className="pv-todo-check">{t.done ? <Check size={10} strokeWidth={3} /> : null}</span>
            <span>{t.label}</span>
          </div>
        ))}
      </div>
      <div className="pv-todo-ring">
        <svg viewBox="0 0 42 42">
          <circle cx="21" cy="21" r="16" className="pv-todo-ring-bg" />
          <circle cx="21" cy="21" r="16" className="pv-todo-ring-fg" />
        </svg>
        <span>
          <b>75%</b>
          <small>done</small>
        </span>
      </div>
    </div>
  );
}

export function CompactVisual({ kind }: { kind: VisualKind }) {
  switch (kind) {
    case "finance":
      return <FinanceVisual />;
    case "chat":
      return <ChatVisual />;
    case "ecommerce":
      return <EcommerceVisual />;
    case "quran":
      return <QuranVisual />;
    case "todo":
      return <TodoVisual />;
    default:
      return <FinanceVisual />;
  }
}
