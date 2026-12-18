import React from "react";

interface PreviewThemeProps {
  theme?: "light" | "dark";
}

/**
 * Coded preview of Elvora's multi-tenant GST ledger & weekly trend,
 * built in the Warm Editorial ramp for the Hero split.
 */
export function HeroElvoraPreview() {
  const invoices = [
    { id: "INV-0342", party: "Verma Electricals", gst: "18%", amount: "₹18,450", status: "Paid" },
    { id: "INV-0341", party: "Shakti Hardware", gst: "12%", amount: "₹14,200", status: "Paid" },
    { id: "INV-0340", party: "Nanda Traders", gst: "18%", amount: "₹10,200", status: "Pending" },
  ];

  return (
    <div
      className="rounded-2xl border border-[#252722]/12 bg-[#F5F1EA] shadow-editorial-card overflow-hidden"
      aria-label="Elvora Multi-Tenant GST Billing Preview"
    >
      {/* Window Header */}
      <div className="px-4 py-3 border-b border-[#252722]/8 bg-[#EAE5DC]/60 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#252722]/20" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#252722]/20" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#252722]/20" />
          <span className="ml-2 font-mono text-xs text-[#57554B]">
            elvora.qd.je / ledger
          </span>
        </div>
        <span className="font-mono text-xs px-2 py-0.5 rounded bg-[#F5F1EA] border border-[#252722]/10 text-[#57554B]">
          Tenant: Store #04
        </span>
      </div>

      {/* Main Content */}
      <div className="p-4 sm:p-6 space-y-4">
        {/* KPI Row */}
        <div className="grid grid-cols-3 gap-3">
          <div className="p-3 rounded-lg bg-[#EAE5DC]/70 border border-[#252722]/8">
            <span className="block text-xs text-[#666459]">Today sales</span>
            <span className="block text-lg sm:text-xl font-medium text-[#252722] mt-1 tabular-nums">
              ₹42,850
            </span>
            <span className="block text-xs font-mono text-[#16a34a] mt-1 tabular-nums">
              +18.2% d/d
            </span>
          </div>

          <div className="p-3 rounded-lg bg-[#EAE5DC]/70 border border-[#252722]/8">
            <span className="block text-xs text-[#666459]">Monthly turnover</span>
            <span className="block text-lg sm:text-xl font-medium text-[#252722] mt-1 tabular-nums">
              ₹8,45,200
            </span>
            <span className="block text-xs font-mono text-[#57554B] mt-1 tabular-nums">
              342 invoices
            </span>
          </div>

          <div className="p-3 rounded-lg bg-[#EAE5DC]/70 border border-[#252722]/8">
            <span className="block text-xs text-[#666459]">Stock alerts</span>
            <span className="block text-lg sm:text-xl font-medium text-[#8E563B] mt-1 tabular-nums">
              6 items
            </span>
            <span className="block text-xs font-mono text-[#666459] mt-1">
              Reorder threshold
            </span>
          </div>
        </div>

        {/* Revenue & GST Liability Chart */}
        <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#252722]/8">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-[#252722]">
              Weekly sales &amp; GST liability trend
            </span>
            <span className="font-mono text-xs text-[#8E563B] tabular-nums">
              Peak Sun · ₹1,62,400
            </span>
          </div>

          <svg
            viewBox="0 0 420 110"
            className="w-full h-28 overflow-visible"
            role="img"
            aria-label="Weekly sales trend rising from Monday to Sunday"
          >
            {/* Muted Grid */}
            <line x1="0" y1="22" x2="420" y2="22" stroke="#252722" strokeOpacity="0.06" />
            <line x1="0" y1="54" x2="420" y2="54" stroke="#252722" strokeOpacity="0.06" />
            <line x1="0" y1="86" x2="420" y2="86" stroke="#252722" strokeOpacity="0.1" />

            <defs>
              <linearGradient id="elvoraArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8E563B" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#8E563B" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Area Fill */}
            <path
              d="M 16 78 L 80 56 L 144 64 L 208 38 L 272 44 L 336 22 L 400 12 L 400 86 L 16 86 Z"
              fill="url(#elvoraArea)"
            />

            {/* Trend Line */}
            <path
              d="M 16 78 L 80 56 L 144 64 L 208 38 L 272 44 L 336 22 L 400 12"
              fill="none"
              stroke="#252722"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Neutral Points */}
            {[
              [16, 78],
              [80, 56],
              [144, 64],
              [208, 38],
              [272, 44],
              [336, 22],
            ].map(([cx, cy], i) => (
              <circle
                key={i}
                cx={cx}
                cy={cy}
                r="3"
                fill="#F5F1EA"
                stroke="#252722"
                strokeWidth="1.5"
              />
            ))}

            {/* Highlighted Current Endpoint */}
            <circle cx="400" cy="12" r="4.5" fill="#8E563B" stroke="#F5F1EA" strokeWidth="1.5" />

            {/* Mono Day Labels */}
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, i) => (
              <text
                key={day}
                x={16 + i * 64}
                y="104"
                textAnchor="middle"
                className="fill-[#666459] text-[11px] font-mono"
              >
                {day}
              </text>
            ))}
          </svg>
        </div>

        {/* Recent Invoices Ledger */}
        <div className="rounded-xl border border-[#252722]/8 bg-[#FAF7F2] divide-y divide-[#252722]/8">
          {invoices.map((inv) => (
            <div
              key={inv.id}
              className="px-3 py-2 flex items-center justify-between gap-2 text-xs"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono text-[#666459] tabular-nums">{inv.id}</span>
                <span className="text-[#252722] font-medium truncate">{inv.party}</span>
              </div>
              <div className="flex items-center gap-3 shrink-0 tabular-nums">
                <span className="font-mono text-[#666459] hidden sm:inline">GST {inv.gst}</span>
                <span className="font-mono font-medium text-[#252722]">{inv.amount}</span>
                <span
                  className={`font-mono px-2 py-0.5 rounded text-xs ${
                    inv.status === "Paid"
                      ? "bg-[#16a34a]/10 text-[#16a34a]"
                      : "bg-[#8E563B]/10 text-[#8E563B]"
                  }`}
                >
                  {inv.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Elvora project card visual: GST tax breakdown & double-entry ledger
 */
export function ElvoraCasePreview({ theme = "dark" }: PreviewThemeProps) {
  const isDark = theme === "dark";
  const entries = [
    { account: "1100 · Cash & Bank", debit: "₹18,450.00", credit: "—" },
    { account: "4000 · Sales Revenue (HSN 8471)", debit: "—", credit: "₹15,635.59" },
    { account: "2210 · Output CGST (9%)", debit: "—", credit: "₹1,407.20" },
    { account: "2220 · Output SGST (9%)", debit: "—", credit: "₹1,407.21" },
  ];

  return (
    <div
      className={`w-full rounded-xl border overflow-hidden ${
        isDark
          ? "bg-[#1D1E1A] border-[#F5F1EA]/10 text-[#F5F1EA]"
          : "bg-[#F5F1EA] border-[#252722]/10 text-[#252722]"
      }`}
    >
      <div
        className={`px-4 py-3 border-b flex items-center justify-between gap-2 ${
          isDark ? "border-[#F5F1EA]/10 bg-[#252722]" : "border-[#252722]/8 bg-[#EAE5DC]/60"
        }`}
      >
        <span className="font-mono text-xs tabular-nums">
          Journal #JE-2026-0342
        </span>
        <span
          className={`font-mono text-xs px-2 py-0.5 rounded ${
            isDark
              ? "bg-[#C98A6B]/15 text-[#C98A6B]"
              : "bg-[#8E563B]/10 text-[#8E563B]"
          }`}
        >
          ACID balanced
        </span>
      </div>

      <div className="p-4 space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div
            className={`p-3 rounded-lg border ${
              isDark ? "bg-[#252722] border-[#F5F1EA]/8" : "bg-[#FAF7F2] border-[#252722]/8"
            }`}
          >
            <span className={`block text-xs ${isDark ? "text-[#A69F93]" : "text-[#666459]"}`}>
              Organization
            </span>
            <span className="block text-sm font-medium mt-1">Verma Electricals LLP</span>
          </div>
          <div
            className={`p-3 rounded-lg border ${
              isDark ? "bg-[#252722] border-[#F5F1EA]/8" : "bg-[#FAF7F2] border-[#252722]/8"
            }`}
          >
            <span className={`block text-xs ${isDark ? "text-[#A69F93]" : "text-[#666459]"}`}>
              Monthly volume
            </span>
            <span className="block text-sm font-medium mt-1 tabular-nums">
              ₹8,45,200 · 342 bills
            </span>
          </div>
        </div>

        {/* Double-Entry Table */}
        <div
          className={`rounded-lg border overflow-hidden ${
            isDark ? "border-[#F5F1EA]/10 bg-[#252722]" : "border-[#252722]/10 bg-[#FAF7F2]"
          }`}
        >
          <div
            className={`grid grid-cols-12 px-3 py-2 text-xs font-mono border-b ${
              isDark
                ? "border-[#F5F1EA]/10 text-[#A69F93] bg-[#2B2D27]"
                : "border-[#252722]/8 text-[#666459] bg-[#EAE5DC]/60"
            }`}
          >
            <span className="col-span-6">Ledger account</span>
            <span className="col-span-3 text-right">Debit</span>
            <span className="col-span-3 text-right">Credit</span>
          </div>
          <div className={`divide-y ${isDark ? "divide-[#F5F1EA]/8" : "divide-[#252722]/8"}`}>
            {entries.map((row) => (
              <div key={row.account} className="grid grid-cols-12 px-3 py-2 text-xs items-center">
                <span className="col-span-6 truncate pr-2">{row.account}</span>
                <span className="col-span-3 text-right font-mono tabular-nums">
                  {row.debit}
                </span>
                <span className="col-span-3 text-right font-mono tabular-nums">
                  {row.credit}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Smart Campus Lost & Found: Asset status & verification registry
 */
export function SmartCampusPreview({ theme = "light" }: PreviewThemeProps) {
  const isDark = theme === "dark";
  const items = [
    { id: "AST-109", name: "TI-84 Plus Calculator", zone: "Block 34 · Lab 402", state: "In verification" },
    { id: "AST-108", name: "Campus ID Card", zone: "Central Library", state: "Claimed" },
    { id: "AST-107", name: "USB-C Charger 65W", zone: "Lecture Hall B", state: "Reported" },
  ];

  const getStateBadge = (state: string) => {
    if (state === "Claimed") return "bg-[#16a34a]/12 text-[#16a34a]";
    if (state === "In verification") {
      return isDark ? "bg-[#C98A6B]/15 text-[#C98A6B]" : "bg-[#8E563B]/12 text-[#8E563B]";
    }
    return isDark ? "bg-[#F5F1EA]/10 text-[#C4BCAF]" : "bg-[#252722]/8 text-[#57554B]";
  };

  return (
    <div
      className={`w-full rounded-xl border overflow-hidden ${
        isDark
          ? "bg-[#1D1E1A] border-[#F5F1EA]/10 text-[#F5F1EA]"
          : "bg-[#F5F1EA] border-[#252722]/10 text-[#252722]"
      }`}
    >
      <div
        className={`px-4 py-3 border-b flex items-center justify-between gap-2 ${
          isDark ? "border-[#F5F1EA]/10 bg-[#252722]" : "border-[#252722]/8 bg-[#EAE5DC]/60"
        }`}
      >
        <span className="font-mono text-xs">GET /api/items?cursor=109</span>
        <span className={`font-mono text-xs ${isDark ? "text-[#A69F93]" : "text-[#666459]"}`}>
          200 OK
        </span>
      </div>

      <div className="p-4 space-y-3">
        {/* Lifecycle Track */}
        <div
          className={`flex items-center justify-between px-3 py-2 rounded-lg text-xs font-mono border ${
            isDark ? "bg-[#252722] border-[#F5F1EA]/8 text-[#C4BCAF]" : "bg-[#FAF7F2] border-[#252722]/8 text-[#57554B]"
          }`}
        >
          <span>1. Reported</span>
          <span aria-hidden="true">→</span>
          <span className={isDark ? "text-[#C98A6B] font-medium" : "text-[#8E563B] font-medium"}>
            2. Verification
          </span>
          <span aria-hidden="true">→</span>
          <span>3. Claimed</span>
        </div>

        <div
          className={`rounded-lg border divide-y ${
            isDark
              ? "border-[#F5F1EA]/10 bg-[#252722] divide-[#F5F1EA]/8"
              : "border-[#252722]/10 bg-[#FAF7F2] divide-[#252722]/8"
          }`}
        >
          {items.map((item) => (
            <div key={item.id} className="px-3 py-3 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className={`font-mono text-xs tabular-nums ${isDark ? "text-[#A69F93]" : "text-[#666459]"}`}>
                    {item.id}
                  </span>
                  <span className="text-sm font-medium truncate">{item.name}</span>
                </div>
                <span className={`text-xs block mt-0.5 ${isDark ? "text-[#A69F93]" : "text-[#666459]"}`}>
                  {item.zone}
                </span>
              </div>
              <span className={`font-mono text-xs px-2 py-0.5 rounded shrink-0 ${getStateBadge(item.state)}`}>
                {item.state}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Code Arena: Algorithm judge & testcase telemetry view
 */
export function CodeArenaPreview({ theme = "dark" }: PreviewThemeProps) {
  const isDark = theme === "dark";
  const cases = [
    { id: "Case 01", input: "n=5, edges=6", time: "4 ms", status: "Passed" },
    { id: "Case 02", input: "n=1000, weighted", time: "12 ms", status: "Passed" },
    { id: "Case 03", input: "disconnected graph", time: "8 ms", status: "Passed" },
  ];

  return (
    <div
      className={`w-full rounded-xl border overflow-hidden ${
        isDark
          ? "bg-[#1D1E1A] border-[#F5F1EA]/10 text-[#F5F1EA]"
          : "bg-[#F5F1EA] border-[#252722]/10 text-[#252722]"
      }`}
    >
      <div
        className={`px-4 py-3 border-b flex items-center justify-between gap-2 ${
          isDark ? "border-[#F5F1EA]/10 bg-[#252722]" : "border-[#252722]/8 bg-[#EAE5DC]/60"
        }`}
      >
        <span className="font-mono text-xs">shortest_path.cpp · C++20</span>
        <span className="font-mono text-xs px-2 py-0.5 rounded bg-[#4cc38a]/15 text-[#4cc38a] tabular-nums">
          Accepted · 3/3
        </span>
      </div>

      <div className="p-4 space-y-3">
        {/* Compact Code Snippet */}
        <pre
          className={`p-3 rounded-lg border font-mono text-xs leading-relaxed overflow-x-auto ${
            isDark
              ? "bg-[#252722] border-[#F5F1EA]/8 text-[#C4BCAF]"
              : "bg-[#FAF7F2] border-[#252722]/8 text-[#57554B]"
          }`}
        >
          <code>{`priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>> pq;\ndist[src] = 0; pq.push({0, src});`}</code>
        </pre>

        {/* Test Cases Table */}
        <div
          className={`rounded-lg border divide-y ${
            isDark
              ? "border-[#F5F1EA]/10 bg-[#252722] divide-[#F5F1EA]/8"
              : "border-[#252722]/10 bg-[#FAF7F2] divide-[#252722]/8"
          }`}
        >
          {cases.map((tc) => (
            <div key={tc.id} className="px-3 py-2 flex items-center justify-between text-xs gap-2">
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono tabular-nums">{tc.id}</span>
                <span className={`font-mono truncate ${isDark ? "text-[#A69F93]" : "text-[#666459]"}`}>
                  {tc.input}
                </span>
              </div>
              <div className="flex items-center gap-3 shrink-0 tabular-nums font-mono">
                <span className={isDark ? "text-[#A69F93]" : "text-[#666459]"}>{tc.time}</span>
                <span className="text-[#4cc38a]">{tc.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * TechPulse: Structured technical editorial reader preview
 */
export function TechPulsePreview({ theme = "light" }: PreviewThemeProps) {
  const isDark = theme === "dark";
  const articles = [
    { topic: "Systems", title: "Write-ahead logs and crash recovery in storage engines", read: "6 min" },
    { topic: "AI Infra", title: "Quantization trade-offs for local inference runtimes", read: "5 min" },
    { topic: "Web", title: "Streaming server components without waterfall fetches", read: "4 min" },
  ];

  return (
    <div
      className={`w-full rounded-xl border overflow-hidden ${
        isDark
          ? "bg-[#1D1E1A] border-[#F5F1EA]/10 text-[#F5F1EA]"
          : "bg-[#F5F1EA] border-[#252722]/10 text-[#252722]"
      }`}
    >
      <div
        className={`px-4 py-3 border-b flex items-center justify-between gap-2 ${
          isDark ? "border-[#F5F1EA]/10 bg-[#252722]" : "border-[#252722]/8 bg-[#EAE5DC]/60"
        }`}
      >
        <span className="font-mono text-xs">techpulse / feed</span>
        <div className="flex items-center gap-2 font-mono text-xs">
          <span className={isDark ? "text-[#C98A6B] font-medium" : "text-[#8E563B] font-medium"}>
            All
          </span>
          <span className={isDark ? "text-[#A69F93]" : "text-[#666459]"}>Systems</span>
          <span className={isDark ? "text-[#A69F93]" : "text-[#666459]"}>AI</span>
        </div>
      </div>

      <div
        className={`divide-y ${
          isDark ? "divide-[#F5F1EA]/8" : "divide-[#252722]/8"
        }`}
      >
        {articles.map((post) => (
          <div key={post.title} className="p-4 flex items-start justify-between gap-4">
            <div className="min-w-0">
              <span
                className={`font-mono text-xs ${
                  isDark ? "text-[#C98A6B]" : "text-[#8E563B]"
                }`}
              >
                {post.topic}
              </span>
              <p className="text-sm font-medium leading-snug mt-1">
                {post.title}
              </p>
            </div>
            <span
              className={`font-mono text-xs shrink-0 tabular-nums ${
                isDark ? "text-[#A69F93]" : "text-[#666459]"
              }`}
            >
              {post.read}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
