import React, { useState } from "react";
import "./index.css";

/** Inline SVG icons (no extra deps) **/
const Icon = {
  Home: ({ active }) => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={active ? "#2563eb" : "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 11l9-7 9 7"></path>
      <path d="M9 22V12h6v10"></path>
    </svg>
  ),
  NFT: ({ active }) => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={active ? "#2563eb" : "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" rx="1"></rect>
      <rect x="14" y="3" width="7" height="7" rx="1"></rect>
      <rect x="14" y="14" width="7" height="7" rx="1"></rect>
      <rect x="3" y="14" width="7" height="7" rx="1"></rect>
    </svg>
  ),
  Sell: ({ active }) => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={active ? "#2563eb" : "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 16V8a2 2 0 0 0-2-2H7l-4 4v6a2 2 0 0 0 2 2h12"></path>
      <path d="M3 10h14"></path>
      <circle cx="19" cy="19" r="3"></circle>
    </svg>
  ),
  Auctions: ({ active }) => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={active ? "#2563eb" : "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 7 7 9l8 8 2-2-8-8z"></path>
      <path d="M22 19H12"></path>
      <path d="m16 12 4-4"></path>
    </svg>
  ),
  Profile: ({ active }) => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={active ? "#2563eb" : "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21a8 8 0 1 0-16 0"></path>
      <circle cx="12" cy="7" r="4"></circle>
    </svg>
  ),
  More: ({ active }) => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={active ? "#2563eb" : "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="5" cy="12" r="1"></circle>
      <circle cx="12" cy="12" r="1"></circle>
      <circle cx="19" cy="12" r="1"></circle>
    </svg>
  ),
};

/** Small UI atoms **/
const NavItem = ({ label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 rounded-xl text-sm border transition ${
      active ? "bg-blue-600 text-white border-blue-600" : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
    }`}
  >
    {label}
  </button>
);

const Section = ({ title, actions, children }) => (
  <div className="bg-white rounded-2xl shadow-sm p-5 border border-slate-200">
    <div className="flex items-center justify-between mb-4">
      <h2 className="text-lg font-semibold text-slate-800">{title}</h2>
      <div className="flex gap-2">{actions}</div>
    </div>
    {children}
  </div>
);

const Card = ({ title, subtitle, cta, onClick }) => (
  <div className="border border-slate-200 rounded-2xl p-4 hover:shadow-sm transition cursor-pointer bg-white" onClick={onClick}>
    <div className="aspect-video w-full bg-slate-100 rounded-xl mb-3 flex items-center justify-center text-slate-400">Image</div>
    <div className="text-slate-800 font-medium">{title}</div>
    {subtitle && <div className="text-slate-500 text-sm">{subtitle}</div>}
    {cta && <button className="mt-3 w-full bg-blue-600 text-white text-sm py-2 rounded-lg">{cta}</button>}
  </div>
);

const Input = (props) => (
  <input
    {...props}
    className={`w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${props.className || ""}`}
  />
);
const Select = ({ children, ...props }) => (
  <select {...props} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
    {children}
  </select>
);
const Textarea = ({ placeholder }) => (
  <textarea
    rows={4}
    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
    placeholder={placeholder}
  />
);
const Pill = ({ children }) => <span className="inline-flex items-center px-2 py-1 rounded-full bg-slate-100 text-slate-600 text-xs border border-slate-200">{children}</span>;

/** Bottom Tab Bar **/
const BottomTabBar = ({ current, onSelect, onOpenMore }) => {
  const Btn = ({ name, page, IconComp }) => {
    const active = current === page;
    return (
      <button onClick={() => onSelect(page)} className={`flex-1 flex flex-col items-center justify-center py-2 text-[11px] ${active ? "text-blue-600 font-medium" : "text-slate-600"}`}>
        <IconComp active={active} />
        <div className="leading-4 mt-0.5">{name}</div>
      </button>
    );
  };
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 border-t border-slate-200 bg-white/95 backdrop-blur z-20 safe-bottom">
      <div className="flex items-stretch">
        <Btn name="Home" page="Home" IconComp={Icon.Home} />
        <Btn name="NFT" page="NFT" IconComp={Icon.NFT} />
        <Btn name="Sell" page="Sell" IconComp={Icon.Sell} />
        <Btn name="Auctions" page="Auctions" IconComp={Icon.Auctions} />
        <Btn name="Profile" page="Profile" IconComp={Icon.Profile} />
        <button onClick={onOpenMore} className="flex-1 flex flex-col items-center justify-center py-2 text-[11px] text-slate-600" aria-label="More pages">
          <Icon.More />
          <div className="leading-4 mt-0.5">More</div>
        </button>
      </div>
    </div>
  );
};

export default function App() {
  const PAGES = ["Home","NFT","Sell","Auctions","Profile","Subscriptions","Staking","Lending","Leaderboard","Admin","Multisig"];
  const [page, setPage] = useState("Home");
  const [selectedToken, setSelectedToken] = useState(null);
  const [showMore, setShowMore] = useState(false);

  const goNFT = (id) => { setSelectedToken(id); setPage("NFT"); };
  const goPage = (p) => setPage(p);
  const openMore = () => setShowMore(true);
  const closeMore = () => setShowMore(false);

  return (
    <div className="min-h-screen bg-slate-50 pb-16 md:pb-0">
      {/* Top Bar */}
      <header className="sticky top-0 z-10 bg-white/90 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-3">
          <div className="font-bold text-slate-900 text-lg">ResearchNFT</div>
          {/* Mobile dropdown */}
          <div className="md:hidden w-40">
            <Select value={page} onChange={(e)=>setPage(e.target.value)} aria-label="Navigate pages">
              {PAGES.map((p)=>(<option key={p} value={p}>{p}</option>))}
            </Select>
          </div>
          {/* Desktop chip bar */}
          <div className="hidden md:flex gap-2 ml-2 flex-1 overflow-x-auto no-scrollbar">
            {PAGES.map((p)=>(<NavItem key={p} label={p} active={page===p} onClick={()=>setPage(p)} />))}
          </div>
          <div className="ml-auto flex items-center gap-2">
            <button className="px-3 py-2 text-sm rounded-lg border border-slate-200">Network: Sepolia</button>
            <button className="px-3 py-2 text-sm rounded-lg bg-slate-900 text-white">Connect Wallet</button>
          </div>
        </div>
      </header>

      {/* Body */}
      <main className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        {page==="Home" && (<>
          <Section title="Discover" actions={<><Input placeholder="Search by title, author, tag" /><Select><option>All</option><option>Equity</option><option>Macro</option><option>Crypto</option></Select></>}>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {Array.from({length:8}).map((_,i)=>(<Card key={i} title={`Research Note #${i+1}`} subtitle="by Author.eth • 0.25 ETH" cta="View" onClick={()=>goNFT(String(i+1))}/>))}
            </div>
          </Section>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Section title="Top Tags">
              <div className="flex flex-wrap gap-2">{["Earnings","M&A","AI","Semis","Banks","Oil"].map(t=><Pill key={t}>#{t}</Pill>)}</div>
            </Section>
            <Section title="Live Auctions">
              <div className="grid grid-cols-2 gap-3">{Array.from({length:4}).map((_,i)=>(<Card key={i} title={`Token #${i+21}`} subtitle="Current bid: 0.42 ETH • 1h 12m left" cta="Bid" onClick={()=>setPage("Auctions")}/>))}</div>
            </Section>
            <Section title="Leaderboard">
              <ol className="text-sm text-slate-700 space-y-2 list-decimal pl-5">
                {Array.from({length:5}).map((_,i)=>(<li key={i} className="flex items-center justify-between"><span>Author{i+1}.eth</span><span className="text-slate-500">Score: {1000 - i*73}</span></li>))}
              </ol>
            </Section>
          </div>
        </>)}

        {page==="NFT" && (<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Section title={`Research NFT #${selectedToken ?? "—"}`} actions={<><Pill>Owner: 0x12...AB</Pill><Pill>Royalty: 5%</Pill></>}>
              <div className="aspect-[16/10] w-full bg-slate-100 rounded-xl mb-4 flex items-center justify-center text-slate-400">PDF Preview</div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Section title="Marketplace" actions={<Pill>Price: 0.25 ETH</Pill>}>
                  <div className="grid grid-cols-2 gap-2"><button className="bg-blue-600 text-white rounded-lg py-2">Buy</button><button className="border border-slate-200 rounded-lg py-2">Make Offer</button></div>
                </Section>
                <Section title="Auction" actions={<Pill>Ends in 01:12:34</Pill>}>
                  <div className="grid grid-cols-2 gap-2"><Input placeholder="Bid Amount (ETH)" /><button className="bg-slate-900 text-white rounded-lg py-2">Place Bid</button></div>
                </Section>
                <Section title="Feedback">
                  <Textarea placeholder="Leave a comment or rating (0-5)" />
                  <div className="flex justify-end mt-2"><button className="bg-slate-900 text-white rounded-lg px-4 py-2">Post</button></div>
                </Section>
                <Section title="Tags">
                  <div className="flex gap-2 mb-3 flex-wrap">{["AI","Earnings","Banks"].map(t=><Pill key={t}>#{t}</Pill>)}</div>
                  <div className="flex gap-2"><Input placeholder="Add tag (e.g. #Semis)" /><button className="border border-slate-200 rounded-lg px-4">Add</button></div>
                </Section>
              </div>
            </Section>
          </div>
          <div className="space-y-6">
            <Section title="Token Info">
              <div className="text-sm text-slate-600 space-y-2">
                <div><span className="font-medium text-slate-700">Token ID:</span> {selectedToken ?? "—"}</div>
                <div><span className="font-medium text-slate-700">Author:</span> 0x9f...88</div>
                <div><span className="font-medium text-slate-700">License:</span> Standard Research License</div>
              </div>
            </Section>
            <Section title="Activity Logs">
              <ul className="text-sm text-slate-700 space-y-2"><li>Sale • 0.25 ETH • yesterday</li><li>Bid • 0.22 ETH • 2 days ago</li><li>Listed • 0.25 ETH • 2 days ago</li></ul>
            </Section>
          </div>
        </div>)}

        {page==="Sell" && (<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Section title="Your NFTs (select to list)">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">{Array.from({length:6}).map((_,i)=>(<Card key={i} title={`Token #${i+1}`} subtitle="Not listed" cta="Select" onClick={()=>goNFT(String(i+1))}/>))}</div>
            </Section>
            <Section title="List for Sale">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3"><Input placeholder="Token ID" /><Input placeholder="Price (ETH)" /><button className="bg-blue-600 text-white rounded-lg">List</button></div>
            </Section>
            <Section title="Create Auction">
              <div className="grid grid-cols-1 md:grid-cols-5 gap-3"><Input placeholder="Token ID" /><Input placeholder="Reserve (ETH)" /><Input placeholder="Start (UTC)" /><Input placeholder="End (UTC)" /><button className="bg-slate-900 text-white rounded-lg">Create</button></div>
            </Section>
          </div>
          <div className="space-y-6">
            <Section title="Active Listings">
              <ul className="text-sm text-slate-700 space-y-2">
                <li className="flex items-center justify-between"><span>Token #4 • 0.35 ETH</span><div className="flex gap-2"><button className="border px-3 py-1 rounded-lg">Update</button><button className="border px-3 py-1 rounded-lg">Cancel</button></div></li>
                <li className="flex items-center justify-between"><span>Token #7 • 0.50 ETH</span><div className="flex gap-2"><button className="border px-3 py-1 rounded-lg">Update</button><button className="border px-3 py-1 rounded-lg">Cancel</button></div></li>
              </ul>
            </Section>
          </div>
        </div>)}

        {page==="Auctions" && (<Section title="Live Auctions" actions={<Select><option>Ending soon</option><option>Highest bid</option><option>Newest</option></Select>}>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {Array.from({length:8}).map((_,i)=>(<Card key={i} title={`Token #${i+40}`} subtitle="Current: 0.42 ETH • 55m left" cta="Bid" onClick={()=>goNFT(String(i+40))}/>))}
          </div>
        </Section>)}

        {page==="Profile" && (<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Section title="Owned NFTs">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">{Array.from({length:6}).map((_,i)=>(<Card key={i} title={`Token #${i+11}`} subtitle="Owned" cta="View" onClick={()=>goNFT(String(i+11))}/>))}</div>
            </Section>
            <Section title="Activity">
              <ul className="text-sm text-slate-700 space-y-2"><li>Purchased Token #2 • 0.25 ETH • today</li><li>Bid Token #22 • 0.33 ETH • 2d ago</li><li>Listed Token #12 • 0.5 ETH • 3d ago</li></ul>
            </Section>
          </div>
          <div className="space-y-6">
            <Section title="Profile">
              <div className="text-sm text-slate-700 space-y-3">
                <div><span className="font-medium">Address:</span> 0xA1...F9</div>
                <div><span className="font-medium">Joined:</span> Jan 2025</div>
                <div className="flex gap-2"><Pill>Sales: 12</Pill><Pill>Rating: 4.8</Pill></div>
              </div>
            </Section>
          </div>
        </div>)}

        {page==="Subscriptions" && (<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Section title="Plans">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">{[{name:"Basic",price:"0.05 ETH / mo"},{name:"Pro",price:"0.15 ETH / mo"},{name:"Team",price:"0.5 ETH / mo"}].map(p=>(
                <div key={p.name} className="border rounded-2xl p-4"><div className="text-slate-800 font-semibold">{p.name}</div><div className="text-slate-500 text-sm">{p.price}</div><button className="mt-3 w-full bg-blue-600 text-white text-sm py-2 rounded-lg">Subscribe</button></div>))}
              </div>
            </Section>
            <Section title="Certificates">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3"><Input placeholder="Token ID" /><div className="flex gap-2"><button className="border px-4 py-2 rounded-lg">Verify</button><button className="border px-4 py-2 rounded-lg">Issue</button><button className="border px-4 py-2 rounded-lg">Revoke</button></div></div>
            </Section>
          </div>
          <div className="space-y-6"><Section title="Your Subscriptions"><ul className="text-sm text-slate-700 space-y-2"><li>Pro • Expires: 2025-12-01</li><li>Token #44 Access • Expires: 2025-10-15</li></ul></Section></div>
        </div>)}

        {page==="Staking" && (<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Section title="Stake an NFT"><div className="grid grid-cols-1 md:grid-cols-4 gap-3"><Input placeholder="Token ID" /><Input placeholder="Lock (days)" /><button className="bg-blue-600 text-white rounded-lg">Stake</button><button className="border rounded-lg">Unstake</button></div></Section>
            <Section title="Rewards"><div className="grid grid-cols-1 md:grid-cols-3 gap-3"><div className="border rounded-2xl p-4"><div className="text-slate-500 text-sm">Pending</div><div className="text-2xl font-semibold">123.45</div></div><div className="border rounded-2xl p-4"><div className="text-slate-500 text-sm">APR</div><div className="text-2xl font-semibold">14.2%</div></div><button className="bg-slate-900 text-white rounded-lg">Claim</button></div></Section>
          </div>
          <div className="space-y-6"><Section title="Staked Positions"><ul className="text-sm text-slate-700 space-y-2"><li>Token #18 • Since: Jun 1 • Lock: 30d</li><li>Token #27 • Since: Jun 10 • Lock: 14d</li></ul></Section></div>
        </div>)}

        {page==="Lending" && (<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Section title="Create Loan Offer"><div className="grid grid-cols-1 md:grid-cols-5 gap-3"><Input placeholder="Token ID" /><Input placeholder="Principal (ETH)" /><Input placeholder="Collateral (ETH)" /><Input placeholder="Due (days)" /><button className="bg-blue-600 text-white rounded-lg">Create</button></div></Section>
            <Section title="Active Loans"><div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="border rounded-2xl p-4"><div className="font-medium text-slate-800 mb-2">Offer #102 • Token #33</div><div className="text-sm text-slate-600 space-y-1"><div>Principal: 1.0 ETH</div><div>Collateral: 1.5 ETH</div><div>Due: 13 days</div></div><div className="grid grid-cols-3 gap-2 mt-3"><button className="border rounded-lg py-2">Fund</button><button className="border rounded-lg py-2">Repay</button><button className="border rounded-lg py-2">Liquidate</button></div></div>
              <div className="border rounded-2xl p-4"><div className="font-medium text-slate-800 mb-2">Offer #103 • Token #41</div><div className="text-sm text-slate-600 space-y-1"><div>Principal: 0.6 ETH</div><div>Collateral: 0.9 ETH</div><div>Due: 5 days</div></div><div className="grid grid-cols-3 gap-2 mt-3"><button className="border rounded-lg py-2">Fund</button><button className="border rounded-lg py-2">Repay</button><button className="border rounded-lg py-2">Liquidate</button></div></div>
            </div></Section>
          </div>
          <div className="space-y-6"><Section title="Risk Notices"><ul className="text-sm text-slate-700 space-y-2 list-disc pl-5"><li>Always verify loan terms on-chain</li><li>Liquidation may affect NFT custody</li><li>Use trusted counterparties</li></ul></Section></div>
        </div>)}

        {page==="Leaderboard" && (<Section title="Top Authors / Tokens" actions={<Select><option>Authors</option><option>Tokens</option></Select>}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{Array.from({length:6}).map((_,i)=>(
            <div key={i} className="border rounded-2xl p-4 flex items-center justify-between">
              <div className="flex items-center gap-3"><div className="w-10 h-10 rounded-full bg-slate-200" /><div><div className="font-medium text-slate-800">Author{i+1}.eth</div><div className="text-slate-500 text-sm">Score: {1000 - i*47}</div></div></div>
              <button className="border rounded-lg px-3 py-1">View</button>
            </div>))}
          </div>
        </Section>)}

        {page==="Admin" && (<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Section title="Metadata & URIs"><div className="grid grid-cols-1 md:grid-cols-3 gap-3"><Input placeholder="Name" /><Input placeholder="Symbol" /><Input placeholder="Base URI" /><button className="bg-slate-900 text-white rounded-lg">Save</button></div></Section>
          <Section title="Royalties"><div className="grid grid-cols-1 md:grid-cols-4 gap-3"><Input placeholder="Receiver (0x...)" /><Input placeholder="BPS (e.g. 500)" /><Input placeholder="Token ID (optional)" /><button className="bg-blue-600 text-white rounded-lg">Set</button></div></Section>
          <Section title="Access Control"><div className="grid grid-cols-1 md:grid-cols-4 gap-3"><Input placeholder="Role (bytes32)" /><Input placeholder="Address (0x...)" /><button className="border rounded-lg">Grant</button><button className="border rounded-lg">Revoke</button></div></Section>
          <Section title="Plans"><div className="grid grid-cols-1 md:grid-cols-5 gap-3"><Input placeholder="Plan ID" /><Input placeholder="Price (ETH)" /><Input placeholder="Period (days)" /><button className="border rounded-lg">Create/Update</button><button className="border rounded-lg">Remove</button></div></Section>
        </div>)}

        {page==="Multisig" && (<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Section title="Propose Transaction"><div className="grid grid-cols-1 md:grid-cols-4 gap-3"><Input placeholder="Target (0x...)" /><Input placeholder="Value (ETH)" /><Input placeholder="Calldata (hex)" /><button className="bg-slate-900 text-white rounded-lg">Propose</button></div></Section>
          <Section title="Queue"><div className="space-y-3">{Array.from({length:4}).map((_,i)=>(
            <div key={i} className="border rounded-2xl p-4 flex items-center justify-between">
              <div><div className="font-medium text-slate-800">Tx #{i+1} • 0xAb...cd</div><div className="text-slate-500 text-sm">Confirmations: {i+1} / 3</div></div>
              <div className="flex gap-2"><button className="border rounded-lg px-3 py-1">Confirm</button><button className="border rounded-lg px-3 py-1">Execute</button></div>
            </div>))}
          </div></Section>
        </div>)}
      </main>

      {/* More Sheet (mobile) */}
      {showMore && (
        <div className="fixed inset-0 z-30 md:hidden">
          <div className="absolute inset-0 bg-black/30" onClick={closeMore} aria-label="Close More menu" />
          <div className="absolute left-0 right-0 bottom-0 bg-white rounded-t-2xl border-t border-slate-200 p-4 space-y-2">
            <div className="text-sm font-semibold text-slate-800 mb-2">More</div>
            {["Subscriptions","Staking","Lending","Leaderboard","Admin","Multisig"].map((p) => (
              <button key={p} onClick={() => { goPage(p); closeMore(); }} className="w-full text-left px-3 py-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-sm">{p}</button>
            ))}
            <button onClick={closeMore} className="w-full mt-2 px-3 py-2 rounded-lg text-sm border border-slate-200">Close</button>
          </div>
        </div>
      )}

      {/* Bottom Tabs */}
      <BottomTabBar current={page} onSelect={goPage} onOpenMore={openMore} />

      <footer className="hidden md:block py-10 text-center text-slate-500 text-sm">© {new Date().getFullYear()} ResearchNFT – Wireframe</footer>
    </div>
  );
}
