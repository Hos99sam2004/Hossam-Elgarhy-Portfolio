"use client";

import { Check, Cloud, FileText, Play, ScanLine, ShieldCheck } from "lucide-react";
import type { ComponentType } from "react";
import type { Project } from "@/lib/content";
import { MiniQR } from "./MiniQR";
import { BrandIcon, StarBurst } from "./icons";
import { CompactVisual } from "./CompactVisuals";

/* ---------------- 1. Digital Menu ---------------- */
function MenuVisual() {
  const items = [
    { emoji: "☕", name: "Frappe", price: "130", tint: "peach" },
    { emoji: "🌯", name: "Shawarma Box", price: "100", tint: "lime" },
    { emoji: "🥭", name: "Mango Juice", price: "70", tint: "amber" },
  ];
  return (
    <div className="pv-inner pv-menu-inner">
      <span className="pv-orb pv-orb-a" />
      <span className="pv-orb pv-orb-b" />
      <div className="pv-browser">
        <div className="pv-browser-bar">
          <span className="pv-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="pv-url">
            <span className="pv-url-dot" />
            digital-menu-h99.web.app/r/nile-cafe-261127
          </span>
          <span className="pv-url-live">
            <b />
            LIVE
          </span>
        </div>
        <div className="pv-menu-body">
          <div className="pv-menu-hero">
            <span className="pv-menu-eyebrow">DIGITAL MENU</span>
            <strong className="pv-menu-brand">
              Nile <em>Café</em>
            </strong>
            <p>Scan · Order · Enjoy</p>
            <div className="pv-menu-pills">
              <span>☕ Coffee</span>
              <span>🥭 Juices</span>
              <span>🌯 Meals</span>
            </div>
            <div className="pv-menu-qr">
              <span className="pv-qr-box">
                <MiniQR />
              </span>
              <span className="pv-qr-copy">
                <b>Table 12</b>
                <small>Scan to order</small>
              </span>
            </div>
            <span className="pv-menu-ring" />
          </div>

          <div className="pv-menu-right">
            <div className="pv-menu-search">
              <span>Search your favorite…</span>
              <b>⌘ K</b>
            </div>
            <div className="pv-menu-cards">
              {items.map((item) => (
                <div className={`pv-dish pv-dish--${item.tint}`} key={item.name}>
                  <span className="pv-dish-emoji">{item.emoji}</span>
                  <strong>{item.name}</strong>
                  <small>EGP {item.price}</small>
                  <span className="pv-dish-add">+</span>
                </div>
              ))}
            </div>
            <div className="pv-menu-orders">
              <span className="pv-menu-order-dot" />
              <span>
                <b>2 new orders</b> · Table 12, Table 7
              </span>
              <span className="pv-menu-order-go">View</span>
            </div>
          </div>
        </div>
      </div>
      <div className="pv-float-chip pv-menu-chip-1">
        <span className="pv-chip-icon">
          <StarBurst />
        </span>
        <span>
          <b>QR ordering</b>
          <small>zero app install</small>
        </span>
      </div>
      <div className="pv-float-chip pv-menu-chip-2">
        <BrandIcon name="supabase" />
        <span>
          <b>Supabase</b>
          <small>secure backend</small>
        </span>
      </div>
    </div>
  );
}

/* ---------------- 2. Gabalawee ---------------- */
function GabalaweeVisual() {
  const workers = [
    { name: "أحمد حسن", role: "نجار · 6 أيام", amount: "1,200" },
    { name: "محمود سيد", role: "حداد · 5 أيام", amount: "950" },
    { name: "كريم فتحي", role: "عامل · 4 أيام", amount: "640" },
  ];
  return (
    <div className="pv-inner pv-gab-inner">
      <span className="pv-orb pv-orb-a" />
      <span className="pv-orb pv-orb-b" />
      <div className="pv-gab-phone">
        <div className="pv-gab-notch" />
        <div className="pv-gab-screen" dir="rtl">
          <div className="pv-gab-top">
            <div>
              <strong>جبلاوي</strong>
              <small>محاسبة العمال والرواتب</small>
            </div>
            <span className="pv-gab-brand">ج</span>
          </div>
          <div className="pv-gab-week">
            <span className="pv-gab-week-label">تسوية الأسبوع</span>
            <div className="pv-gab-week-row">
              <strong>الأسبوع 24</strong>
              <span>Offline ✓</span>
            </div>
            <div className="pv-gab-week-meta">
              <span>السبت 13 ديسمبر</span>
              <span>الجمعة 19 ديسمبر</span>
            </div>
          </div>
          <div className="pv-gab-list">
            {workers.map((w, i) => (
              <div className="pv-gab-worker" key={w.name}>
                <span className={`pv-gab-avatar av-${i}`}>{w.name.slice(0, 1)}</span>
                <span className="pv-gab-worker-copy">
                  <b>{w.name}</b>
                  <small>{w.role}</small>
                </span>
                <span className="pv-gab-amount">
                  <b>{w.amount}</b>
                  <small>ج.م</small>
                </span>
              </div>
            ))}
          </div>
          <div className="pv-gab-deduct">
            <span>سلف وخصومات</span>
            <b>− 340 ج.م</b>
          </div>
          <div className="pv-gab-total">
            <span>صافي المستحق</span>
            <strong>2,450 ج.م</strong>
          </div>
          <div className="pv-gab-btn">اعتماد التسوية</div>
          <div className="pv-gab-report">
            <FileText size={10} />
            <span>تصدير PDF · Excel</span>
          </div>
        </div>
      </div>

      <div className="pv-gab-card pv-gab-card-a">
        <span className="pv-gab-card-ic">
          <ShieldCheck size={14} />
        </span>
        <span>
          <b>Ed25519 License</b>
          <small>device-bound · signed</small>
        </span>
        <Check size={13} className="pv-gab-ok" />
      </div>
      <div className="pv-gab-card pv-gab-card-b">
        <span className="pv-gab-card-ic ic-lime">
          <Cloud size={14} />
        </span>
        <span>
          <b>Background payroll</b>
          <small>Workmanager · auto backup</small>
        </span>
        <span className="pv-gab-pulse" />
      </div>
    </div>
  );
}

/* ---------------- 3. Kasherak POS ---------------- */
function KasherakVisual() {
  const products = [
    { emoji: "☕", name: "قهوة تركي", price: "35" },
    { emoji: "🍵", name: "شاي بالنعناع", price: "20" },
    { emoji: "🥤", name: "مياه غازية", price: "25" },
    { emoji: "🧃", name: "عصير مانجو", price: "45" },
    { emoji: "🍪", name: "بسكويت", price: "15" },
    { emoji: "🥔", name: "شيبسي", price: "20" },
  ];
  const cart = [
    { name: "قهوة تركي", qty: "×2", price: "70" },
    { name: "عصير مانجو", qty: "×1", price: "45" },
    { name: "شاي بالنعناع", qty: "×3", price: "60" },
    { name: "بسكويت", qty: "×2", price: "30" },
  ];
  return (
    <div className="pv-inner pv-kash-inner">
      <span className="pv-orb pv-orb-a" />
      <div className="pv-kash-win" dir="rtl">
        <div className="pv-kash-side">
          <span className="pv-kash-logo">ك</span>
          <span className="pv-kash-ic is-on">▦</span>
          <span className="pv-kash-ic">🧾</span>
          <span className="pv-kash-ic">📦</span>
          <span className="pv-kash-ic">📊</span>
          <span className="pv-kash-ic pv-kash-ic-end">⚙</span>
        </div>
        <div className="pv-kash-main">
          <div className="pv-kash-top">
            <div>
              <strong>نقطة البيع</strong>
              <small>فرع المنوفية · وردية صباحية</small>
            </div>
            <div className="pv-kash-top-pills">
              <span className="pv-kash-search">ابحث أو امسح باركود…</span>
              <span className="pv-kash-os">Windows + Android</span>
            </div>
          </div>
          <div className="pv-kash-grid">
            {products.map((p, i) => (
              <div className={`pv-kash-prod ${i === 1 ? "is-active" : ""}`} key={p.name}>
                <span className="pv-kash-emoji">{p.emoji}</span>
                <b>{p.name}</b>
                <small>{p.price}.00 ج.م</small>
              </div>
            ))}
          </div>
          <div className="pv-kash-barcode">
            <span className="pv-kash-bars" />
            <small>SKU 622103 · Barcode ready</small>
          </div>
        </div>
        <div className="pv-kash-cart">
          <div className="pv-kash-cart-head">
            <div>
              <strong>الطلب #1042</strong>
              <small>3 أصناف · تيك أواي</small>
            </div>
            <span>⌫</span>
          </div>
          <div className="pv-kash-items">
            {cart.map((item) => (
              <div className="pv-kash-item" key={item.name}>
                <span>
                  <b>{item.name}</b>
                  <small>{item.qty}</small>
                </span>
                <strong>{item.price}</strong>
              </div>
            ))}
          </div>
          <div className="pv-kash-sum">
            <span>
              <small>الإجمالي الفرعي</small>
              <b>205.00</b>
            </span>
            <span>
              <small>ضريبة القيمة المضافة</small>
              <b>40.00</b>
            </span>
          </div>
          <div className="pv-kash-total">
            <span>الإجمالي</span>
            <strong>245.00 ج.م</strong>
          </div>
          <div className="pv-kash-pay">دفع · F9</div>
        </div>
      </div>
      <div className="pv-kash-chip pv-kash-chip-a">
        <Check size={12} />
        Google Drive backup
      </div>
      <div className="pv-kash-chip pv-kash-chip-b">
        <span className="pv-kash-dot" />
        Offline mode · local DB
      </div>
    </div>
  );
}

/* ---------------- 4. Attendance QR ---------------- */
function AttendanceVisual() {
  const students = [
    { name: "Sara Ahmed", id: "20240118", status: "Present", initials: "SA", color: "pink" },
    { name: "Omar Khaled", id: "20240204", status: "Present", initials: "OK", color: "violet" },
    { name: "Nour Hassan", id: "20240311", status: "Late", initials: "NH", color: "cyan" },
    { name: "Youssef Ali", id: "20240327", status: "Present", initials: "YA", color: "lime" },
  ];
  return (
    <div className="pv-inner pv-att-inner">
      <span className="pv-orb pv-orb-a" />
      <span className="pv-orb pv-orb-b" />
      <div className="pv-att-dash">
        <div className="pv-att-head">
          <div>
            <span className="pv-att-crumb">CS-301 · Lecture 8</span>
            <strong>Live attendance</strong>
          </div>
          <span className="pv-att-live">
            <b />
            SESSION LIVE
          </span>
        </div>
        <div className="pv-att-stats">
          <div className="pv-att-ring">
            <svg viewBox="0 0 42 42">
              <circle cx="21" cy="21" r="16" className="pv-att-ring-bg" />
              <circle cx="21" cy="21" r="16" className="pv-att-ring-fg" />
            </svg>
            <span>
              <b>94%</b>
              <small>present</small>
            </span>
          </div>
          <div className="pv-att-nums">
            <span>
              <b>47</b>
              <small>Checked in</small>
            </span>
            <span>
              <b>50</b>
              <small>Enrolled</small>
            </span>
            <span>
              <b>08:42</b>
              <small>Session timer</small>
            </span>
          </div>
        </div>
        <div className="pv-att-table">
          {students.map((s) => (
            <div className="pv-att-row" key={s.name}>
              <span className={`pv-att-avatar av-${s.color}`}>{s.initials}</span>
              <span className="pv-att-name">
                <b>{s.name}</b>
                <small>ID {s.id}</small>
              </span>
              <span className={`pv-att-status ${s.status === "Late" ? "is-late" : ""}`}>
                {s.status === "Late" ? "Late" : "✓ Present"}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="pv-att-phone">
        <div className="pv-att-phone-notch" />
        <div className="pv-att-phone-screen">
          <span className="pv-att-phone-tag">
            <ScanLine size={11} /> QR CHECK-IN
          </span>
          <strong>Scan to mark attendance</strong>
          <small>CS-301 · Room B204</small>
          <div className="pv-att-qr">
            <MiniQR />
            <span className="pv-att-scan" />
            <i className="pv-corner c1" />
            <i className="pv-corner c2" />
            <i className="pv-corner c3" />
            <i className="pv-corner c4" />
          </div>
          <div className="pv-att-phone-code">
            <span>Session code</span>
            <b>ATT-8F3K</b>
          </div>
        </div>
      </div>

      <div className="pv-att-chip">
        <span className="pv-att-chip-ic">N</span>
        <span>
          <b>Node.js + MongoDB</b>
          <small>REST API · BLoC</small>
        </span>
      </div>
    </div>
  );
}

/* ---------------- 5. Saatak 36h Clock ---------------- */
function SaatakVisual() {
  const ticks = Array.from({ length: 36 }, (_, i) => i);
  const labels = Array.from({ length: 12 }, (_, i) => i * 3);
  const R = 54;
  const CX = 60;
  const CY = 60;

  return (
    <div className="pv-inner pv-saatak-inner">
      <span className="pv-orb pv-orb-a" />
      <span className="pv-orb pv-orb-b" />
      <div className="pv-clock-wrap">
        <svg viewBox="0 0 120 120" className="pv-clock">
          <defs>
            <radialGradient id="clockFace" cx="50%" cy="42%" r="65%">
              <stop offset="0%" stopColor="#1b1730" />
              <stop offset="70%" stopColor="#0c0a18" />
              <stop offset="100%" stopColor="#06050d" />
            </radialGradient>
            <linearGradient id="clockRim" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffd27a" />
              <stop offset="45%" stopColor="#ffb347" />
              <stop offset="100%" stopColor="#7c3aed" />
            </linearGradient>
            <linearGradient id="handGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fff4d6" />
              <stop offset="100%" stopColor="#ffb347" />
            </linearGradient>
          </defs>
          <circle cx={CX} cy={CY} r="57" fill="url(#clockFace)" stroke="url(#clockRim)" strokeWidth="1.6" />
          <circle cx={CX} cy={CY} r="51" fill="none" stroke="rgba(255,255,255,.08)" strokeWidth=".4" />
          <circle cx={CX} cy={CY} r="40" fill="none" stroke="rgba(255,179,71,.16)" strokeWidth=".4" strokeDasharray="1 3" />
          {ticks.map((i) => {
            const major = i % 3 === 0;
            return (
              <g key={i} transform={`rotate(${i * 10} ${CX} ${CY})`}>
                <line
                  x1={CX}
                  y1={CY - 51}
                  x2={CX}
                  y2={CY - (major ? 45.5 : 48)}
                  stroke={major ? "#ffb347" : "rgba(244,246,255,.42)"}
                  strokeWidth={major ? 1.15 : 0.5}
                  strokeLinecap="round"
                />
              </g>
            );
          })}
          {labels.map((n, i) => {
            const angle = ((i * 30 - 90) * Math.PI) / 180;
            const x = (CX + Math.cos(angle) * 37.5).toFixed(2);
            const y = (CY + Math.sin(angle) * 37.5 + 1.7).toFixed(2);
            return (
              <text
                key={n}
                x={x}
                y={y}
                textAnchor="middle"
                fontSize="5.6"
                fontWeight="600"
                fontFamily="'Space Grotesk', sans-serif"
                fill={n === 27 ? "#c6ff3d" : "#e9ecfb"}
              >
                {n}
              </text>
            );
          })}
          <text x={CX} y={CY + 21} textAnchor="middle" fontSize="2.9" letterSpacing="1.2" fill="rgba(244,246,255,.45)" fontFamily="'JetBrains Mono', monospace">
            36-HOUR
          </text>
          {/* 26:40 → hour hand 266.67° */}
          <g transform={`rotate(266.67 ${CX} ${CY})`}>
            <line x1={CX} y1={CY + 5} x2={CX} y2={CY - 27} stroke="url(#handGrad)" strokeWidth="3.2" strokeLinecap="round" />
            <circle cx={CX} cy={CY - 26} r="2.4" fill="#0b0916" stroke="#ffb347" strokeWidth="1.1" />
          </g>
          {/* minute hand 240° */}
          <g transform={`rotate(240 ${CX} ${CY})`}>
            <line x1={CX} y1={CY + 7} x2={CX} y2={CY - 38} stroke="#f4f6ff" strokeWidth="1.7" strokeLinecap="round" />
          </g>
          {/* second hand */}
          <g transform={`rotate(132 ${CX} ${CY})`}>
            <line x1={CX} y1={CY + 9} x2={CX} y2={CY - 41} stroke="#c6ff3d" strokeWidth=".6" strokeLinecap="round" />
          </g>
          <circle cx={CX} cy={CY} r="3.4" fill="#ffb347" stroke="#0b0916" strokeWidth="1.4" />
          <circle cx={CX} cy={CY} r="1" fill="#0b0916" />
        </svg>
        <span className="pv-clock-glow" />
      </div>

      <div className="pv-saatak-panel">
        <span className="pv-saatak-kicker">SAATAK · ساعة 36</span>
        <div className="pv-saatak-digital">
          <strong>26:40</strong>
          <span>
            <b>hour</b>
            <b>min</b>
          </span>
        </div>
        <div className="pv-saatak-modes">
          <span>12h</span>
          <span>24h</span>
          <span className="is-on">36h</span>
        </div>
        <div className="pv-saatak-rows">
          <div className="pv-saatak-row">
            <span className="pv-saatak-row-ic">▦</span>
            <span>
              <b>Home-screen widget</b>
              <small>Live · updates every minute</small>
            </span>
            <i className="pv-saatak-toggle" />
          </div>
          <div className="pv-saatak-row">
            <span className="pv-saatak-row-ic ic-lime">⏰</span>
            <span>
              <b>Native alarm</b>
              <small>Fajr · 05:12 AM</small>
            </span>
            <i className="pv-saatak-toggle is-off" />
          </div>
        </div>
      </div>
      <span className="pv-saatak-theme">
        <i />
        Light / Dark · instant
      </span>
    </div>
  );
}

/* ---------------- 6. AI Classifier ---------------- */
function CatArt() {
  return (
    <svg viewBox="0 0 100 100" className="pv-ai-cat" aria-hidden="true">
      <defs>
        <linearGradient id="aiBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3b1d8f" />
          <stop offset="55%" stopColor="#6d28d9" />
          <stop offset="100%" stopColor="#0e7490" />
        </linearGradient>
        <radialGradient id="aiGlow" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="rgba(198,255,61,.36)" />
          <stop offset="100%" stopColor="rgba(198,255,61,0)" />
        </radialGradient>
        <linearGradient id="catFur" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffd98a" />
          <stop offset="100%" stopColor="#f59e4b" />
        </linearGradient>
      </defs>
      <rect width="100" height="100" fill="url(#aiBg)" />
      <circle cx="50" cy="46" r="36" fill="url(#aiGlow)" />
      <circle cx="18" cy="18" r="9" fill="rgba(255,255,255,.13)" />
      <circle cx="86" cy="28" r="5" fill="rgba(198,255,61,.35)" />
      <circle cx="80" cy="82" r="12" fill="rgba(255,255,255,.08)" />
      {/* ears */}
      <path d="M23 46 L25 22 L43 36 Z" fill="url(#catFur)" />
      <path d="M77 46 L75 22 L57 36 Z" fill="url(#catFur)" />
      <path d="M28 41 L29 28 L39 36 Z" fill="#ff8fa3" />
      <path d="M72 41 L71 28 L61 36 Z" fill="#ff8fa3" />
      {/* head */}
      <ellipse cx="50" cy="55" rx="29" ry="25" fill="url(#catFur)" />
      {/* stripes */}
      <path d="M43 34 q3 5 0 9 M50 32 q0 6 0 10 M57 34 q-3 5 0 9" stroke="#c2742a" strokeWidth="2" fill="none" strokeLinecap="round" opacity=".65" />
      {/* eyes */}
      <ellipse cx="39" cy="54" rx="5.2" ry="6" fill="#14210c" />
      <ellipse cx="61" cy="54" rx="5.2" ry="6" fill="#14210c" />
      <ellipse cx="39" cy="53" rx="3.2" ry="4.2" fill="#c6ff3d" />
      <ellipse cx="61" cy="53" rx="3.2" ry="4.2" fill="#c6ff3d" />
      <ellipse cx="39" cy="53" rx="1.2" ry="3.4" fill="#0a1206" />
      <ellipse cx="61" cy="53" rx="1.2" ry="3.4" fill="#0a1206" />
      <circle cx="37.8" cy="51" r="1" fill="#fff" />
      <circle cx="59.8" cy="51" r="1" fill="#fff" />
      {/* nose + mouth */}
      <path d="M47 63 L53 63 L50 67 Z" fill="#ff7b93" />
      <path d="M50 67 q-3 4 -6 1 M50 67 q3 4 6 1" stroke="#7a3d12" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      {/* whiskers */}
      <path d="M27 61 L12 58 M27 65 L13 67 M73 61 L88 58 M73 65 L87 67" stroke="#fff" strokeWidth="1" strokeLinecap="round" opacity=".8" />
      {/* paws */}
      <ellipse cx="38" cy="84" rx="9" ry="6" fill="#ffd98a" />
      <ellipse cx="62" cy="84" rx="9" ry="6" fill="#ffd98a" />
    </svg>
  );
}

function AiVisual() {
  const bars = [
    { label: "Cat", pct: 90, cls: "is-top" },
    { label: "Fox", pct: 6 },
    { label: "Dog", pct: 4 },
  ];
  return (
    <div className="pv-inner pv-ai-inner">
      <span className="pv-orb pv-orb-a" />
      <div className="pv-ai-card">
        <div className="pv-ai-photo">
          <CatArt />
          <span className="pv-ai-scan" />
          <i className="pv-ai-corner c1" />
          <i className="pv-ai-corner c2" />
          <i className="pv-ai-corner c3" />
          <i className="pv-ai-corner c4" />
          <span className="pv-ai-tag">
            <span className="dot-live" />
            cat · 96% box
          </span>
        </div>
        <div className="pv-ai-meta">
          <span>
            <b>IMG_0421.jpg</b>
            <small>224 × 224 · on-device</small>
          </span>
          <span className="pv-ai-chip">
            <BrandIcon name="tensorflow" />
            TFLite
          </span>
        </div>
      </div>

      <div className="pv-ai-panel">
        <span className="pv-ai-kicker">MODEL OUTPUT</span>
        <strong className="pv-ai-title">What&apos;s in this image?</strong>
        <div className="pv-ai-bars">
          {bars.map((b) => (
            <div className={`pv-ai-bar-row ${b.cls ?? ""}`} key={b.label}>
              <div className="pv-ai-bar-head">
                <span>{b.label}</span>
                <b>{b.pct}%</b>
              </div>
              <div className="pv-ai-bar">
                <i style={{ width: `${b.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
        <div className="pv-ai-foot">
          <span>
            <Check size={11} /> 90% accuracy
          </span>
          <span>12 ms · offline</span>
        </div>
      </div>

      <div className="pv-ai-float">
        <span className="pv-ai-float-ic">
          <BrandIcon name="tensorflow" />
        </span>
        <span>
          <b>Real-time inference</b>
          <small>no cloud · private by design</small>
        </span>
      </div>
      <span className="pv-ai-play" aria-hidden="true">
        <Play size={11} fill="currentColor" />
      </span>
    </div>
  );
}

const FEATURED_VISUALS: Record<string, ComponentType> = {
  menu: MenuVisual,
  gabalawee: GabalaweeVisual,
  kasherak: KasherakVisual,
  attendance: AttendanceVisual,
  saatak: SaatakVisual,
  ai: AiVisual,
};

export function ProjectVisual({ project }: { project: Project }) {
  if (!project.featured) {
    return (
      <div className={`pv pv-compact pv-compact--${project.visual}`}>
        <CompactVisual kind={project.visual} />
      </div>
    );
  }
  const Visual = FEATURED_VISUALS[project.visual] ?? MenuVisual;
  return (
    <div className={`pv pv-featured pv-${project.visual}`}>
      <Visual />
    </div>
  );
}
