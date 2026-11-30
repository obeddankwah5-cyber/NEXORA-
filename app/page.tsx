"use client";

import { useMemo, useState } from "react";
import {
  ArrowRight, ArrowUpRight, BookOpen, BriefcaseBusiness, Check, ChevronDown,
  FileText, GraduationCap, Layers3, Menu, MessageSquareText, Palette,
  Presentation, Search, ShieldCheck, Sparkles, WandSparkles, X, Zap,
  Calculator, ReceiptText, FileCheck2, FolderOpen, Clock3, Plus, Download,
  LayoutTemplate, Globe2, Play, Star, Building2, ChartNoAxesCombined
} from "lucide-react";

type Template = {name:string;category:string;style:string;description:string;tag:string};
const presentationTemplates:Template[] = [
  {name:"Executive Strategy",category:"Business",style:"Navy / Minimal",description:"A confident, structured deck for leadership and planning.",tag:"Popular"},
  {name:"Research Thesis",category:"Academic",style:"Clean / Editorial",description:"Clear research sections, methodology and findings.",tag:"Academic"},
  {name:"Startup Pitch",category:"Business",style:"Bold / Gradient",description:"A polished investor story with metrics and milestones.",tag:"Featured"},
  {name:"Lecture Notes",category:"Education",style:"Light / Structured",description:"Readable teaching slides with diagrams and summaries.",tag:"Study"},
  {name:"Marketing Campaign",category:"Marketing",style:"Vibrant / Visual",description:"Campaign concepts, audience insights and performance.",tag:"Creative"},
  {name:"Project Defence",category:"Academic",style:"Modern / Formal",description:"A professional flow for project presentations.",tag:"Academic"}
];
const invoiceTemplates:Template[] = [
  {name:"Blue Corporate",category:"Corporate",style:"Navy / Blue",description:"A crisp invoice for established businesses.",tag:"Popular"},
  {name:"Minimal Studio",category:"Freelance",style:"White / Minimal",description:"A clean layout for independent professionals.",tag:"Simple"},
  {name:"Black Label",category:"Premium",style:"Black / Gold",description:"An elegant premium invoice design.",tag:"Premium"},
  {name:"Trade & Supply",category:"Industry",style:"Structured / Bold",description:"Space for quantities, units and delivery details.",tag:"Industry"},
  {name:"Creative Services",category:"Freelance",style:"Colour / Modern",description:"A flexible invoice for creative studios.",tag:"Modern"},
  {name:"Service Professional",category:"Services",style:"Clean / Formal",description:"A practical layout for service providers.",tag:"Business"}
];
const tools = [
  {icon:Presentation,title:"Presentation maker",desc:"Turn a topic, outline or uploaded material into an editable slide deck.",color:"bg-blue-50 text-blue-700"},
  {icon:BookOpen,title:"Academic documents",desc:"Draft assignments, proposals, reports, summaries and study guides.",color:"bg-violet-50 text-violet-700"},
  {icon:WandSparkles,title:"Notes to slides",desc:"Bring in notes or documents and shape them into a presentation.",color:"bg-cyan-50 text-cyan-700"},
  {icon:Calculator,title:"Invoice generator",desc:"Create branded invoices with automatic totals and payment details.",color:"bg-emerald-50 text-emerald-700"},
  {icon:ReceiptText,title:"Business documents",desc:"Prepare quotations, receipts, purchase orders and delivery notes.",color:"bg-amber-50 text-amber-700"},
  {icon:FolderOpen,title:"Document workspace",desc:"Keep your generated work organised in one place.",color:"bg-pink-50 text-pink-700"}
];

function Logo(){return <a href="#" className="flex items-center gap-2.5"><span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-blue-600 to-cyan-400 text-white shadow-lg shadow-blue-600/20"><span className="brand-font text-xl font-extrabold">N</span></span><span className="brand-font text-[21px] font-extrabold tracking-[.16em] text-[#0b1c3b]">NEXORA</span></a>}

function TemplateCard({item,index,kind}:{item:Template;index:number;kind:"slides"|"invoice"}) {
  const palettes = kind==="slides"
    ? [["#10264c","#3278dc","#e8f3ff"],["#33265f","#9275e8","#f1edff"],["#102d36","#2aa9a2","#e6f7f4"]]
    : [["#10264c","#3478dd","#f1f6ff"],["#282b35","#bd9b59","#faf7ef"],["#19463b","#4c9a79","#edf8f1"]];
  const p=palettes[index%palettes.length];
  return <article className="card-hover overflow-hidden rounded-2xl border border-slate-200 bg-white">
    <div className="relative h-40 overflow-hidden p-4" style={{background:p[2]}}>
      <div className="absolute inset-x-5 top-5 bottom-5 rounded-lg bg-white shadow-xl" style={{borderTop:"5px solid "+p[1]}}>
        <div className="p-3"><div className="mb-3 h-2 w-1/3 rounded" style={{background:p[0]}}/><div className="h-1.5 w-4/5 rounded bg-slate-200"/><div className="mt-2 h-1.5 w-3/5 rounded bg-slate-100"/>
        {kind==="slides"?<div className="mt-4 grid grid-cols-3 gap-2"><div className="h-10 rounded" style={{background:p[2]}}/><div className="h-10 rounded" style={{background:p[1],opacity:.5}}/><div className="h-10 rounded" style={{background:p[2]}}/></div>:<div className="mt-4 space-y-2"><div className="h-1.5 rounded bg-slate-100"/><div className="h-1.5 rounded bg-slate-100"/><div className="ml-auto h-5 w-1/3 rounded" style={{background:p[2]}}/></div>}
        </div>
      </div>
      <span className="absolute right-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold text-slate-600">{item.tag}</span>
    </div>
    <div className="p-4"><div className="flex items-start justify-between gap-2"><div><h3 className="font-bold text-slate-900">{item.name}</h3><p className="mt-1 text-xs text-slate-500">{item.style}</p></div><button aria-label={"Preview "+item.name} className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:border-blue-300 hover:text-blue-600"><ArrowUpRight size={16}/></button></div><p className="mt-3 text-sm leading-6 text-slate-500">{item.description}</p></div>
  </article>
}

export default function Home(){
  const [mobileOpen,setMobileOpen]=useState(false);
  const [activeTab,setActiveTab]=useState<"slides"|"invoice">("slides");
  const [filter,setFilter]=useState("All");
  const [query,setQuery]=useState("");
  const [amount,setAmount]=useState("1250");
  const [quantity,setQuantity]=useState("2");
  const [rate,setRate]=useState("15");
  const [notice,setNotice]=useState("");
  const categories=activeTab==="slides"?["All","Academic","Business","Education","Marketing"]:["All","Corporate","Freelance","Premium","Industry","Services"];
  const items=activeTab==="slides"?presentationTemplates:invoiceTemplates;
  const filtered=useMemo(()=>items.filter(t=>(filter==="All"||t.category===filter)&&t.name.toLowerCase().includes(query.toLowerCase())),[items,filter,query]);
  const subtotal=(Number(amount)||0)*(Number(quantity)||0);
  const total=subtotal+(subtotal*(Number(rate)||0)/100);
  const announce=(s:string)=>{setNotice(s);window.setTimeout(()=>setNotice(""),3200)};
  return <main className="min-h-screen overflow-hidden bg-white">
    <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/90 backdrop-blur-xl">
      <div className="shell flex h-[76px] items-center justify-between">
        <Logo/>
        <nav className="hidden items-center gap-8 text-sm font-semibold text-slate-600 md:flex"><a className="hover:text-blue-600" href="#academic">Academic</a><a className="hover:text-blue-600" href="#business">Business</a><a className="hover:text-blue-600" href="#templates">Templates</a><a className="hover:text-blue-600" href="#workspace">Workspace</a></nav>
        <div className="hidden items-center gap-3 md:flex"><button onClick={()=>announce("Account registration will be connected in the next development phase.")} className="px-4 py-2.5 text-sm font-bold text-slate-700">Log in</button><button onClick={()=>announce("Account creation will be connected in the next development phase.")} className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700">Get started <ArrowRight className="ml-1 inline" size={15}/></button></div>
        <button onClick={()=>setMobileOpen(!mobileOpen)} className="rounded-lg border border-slate-200 p-2 md:hidden" aria-label="Toggle menu">{mobileOpen?<X/>:<Menu/>}</button>
      </div>
      {mobileOpen&&<div className="shell grid gap-3 border-t border-slate-100 py-4 text-sm font-semibold md:hidden"><a href="#academic" onClick={()=>setMobileOpen(false)}>Academic Studio</a><a href="#business" onClick={()=>setMobileOpen(false)}>Business Studio</a><a href="#templates" onClick={()=>setMobileOpen(false)}>Templates</a><a href="#workspace" onClick={()=>setMobileOpen(false)}>Workspace</a></div>}
    </header>

    <section className="relative isolate overflow-hidden bg-[#08162f] text-white">
      <div className="hero-grid absolute inset-0 opacity-50"/>
      <div className="absolute -right-32 -top-40 h-[520px] w-[520px] rounded-full bg-blue-600/30 blur-[100px]"/>
      <div className="absolute -bottom-48 left-1/4 h-[420px] w-[420px] rounded-full bg-cyan-400/15 blur-[100px]"/>
      <div className="shell relative grid min-h-[610px] items-center gap-12 py-20 lg:grid-cols-[1.08fr_.92fr]">
        <div><div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-300/25 bg-blue-400/10 px-4 py-2 text-xs font-bold tracking-wide text-blue-100"><span className="pulse-dot h-2 w-2 rounded-full bg-cyan-300"/> YOUR ACADEMIC & BUSINESS WORKSPACE</div>
          <h1 className="brand-font max-w-2xl text-5xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl lg:text-[68px]">Ideas into work.<br/><span className="gradient-text">Work into impact.</span></h1>
          <p className="mt-7 max-w-xl text-base leading-8 text-blue-100/75 sm:text-lg">Create polished presentations, academic documents and professional business paperwork in one beautifully organised workspace.</p>
          <div className="mt-9 flex flex-wrap gap-3"><a href="#academic" className="rounded-xl bg-blue-500 px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-blue-500/25 transition hover:-translate-y-0.5 hover:bg-blue-400">Explore NEXORA <ArrowRight className="ml-2 inline" size={16}/></a><a href="#templates" className="glass rounded-xl px-6 py-3.5 text-sm font-bold text-white hover:bg-white/15"><Play className="mr-2 inline" size={15}/> Explore templates</a></div>
          <div className="mt-12 flex flex-wrap gap-7 text-xs font-semibold text-blue-100/65"><span className="flex items-center gap-2"><ShieldCheck size={16}/> Secure workspace</span><span className="flex items-center gap-2"><Zap size={16}/> Built for productivity</span><span className="flex items-center gap-2"><Globe2 size={16}/> Made for every market</span></div>
        </div>
        <div className="relative mx-auto w-full max-w-[510px]">
          <div className="float relative rounded-[28px] border border-white/15 bg-white/10 p-3 shadow-2xl shadow-black/30 backdrop-blur-xl">
            <div className="rounded-[20px] bg-white p-5 text-slate-900 sm:p-6"><div className="flex items-center justify-between"><div><p className="text-xs font-bold text-blue-600">NEXORA WORKSPACE</p><h2 className="brand-font mt-1 text-xl font-extrabold">Good morning.</h2><p className="mt-1 text-xs text-slate-500">What would you like to create today?</p></div><div className="grid h-10 w-10 place-items-center rounded-xl bg-blue-50 text-blue-600"><Sparkles/></div></div>
              <div className="mt-6 grid grid-cols-2 gap-3"><div className="rounded-2xl bg-blue-50 p-4"><Presentation className="text-blue-600"/><p className="mt-4 text-sm font-bold">Presentation</p><p className="mt-1 text-[11px] text-slate-500">Start with a topic</p></div><div className="rounded-2xl bg-emerald-50 p-4"><FileText className="text-emerald-600"/><p className="mt-4 text-sm font-bold">Create invoice</p><p className="mt-1 text-[11px] text-slate-500">Make it professional</p></div><div className="rounded-2xl bg-violet-50 p-4"><BookOpen className="text-violet-600"/><p className="mt-4 text-sm font-bold">Study materials</p><p className="mt-1 text-[11px] text-slate-500">Learn more efficiently</p></div><div className="rounded-2xl bg-amber-50 p-4"><FolderOpen className="text-amber-600"/><p className="mt-4 text-sm font-bold">My documents</p><p className="mt-1 text-[11px] text-slate-500">Everything in one place</p></div></div>
              <div className="mt-4 rounded-xl border border-slate-100 p-4"><div className="flex items-center justify-between"><span className="text-xs font-bold">Recent activity</span><span className="text-[10px] text-slate-400">Workspace preview</span></div><div className="mt-3 flex items-center gap-3"><div className="grid h-9 w-9 place-items-center rounded-lg bg-blue-50 text-blue-600"><FileCheck2 size={17}/></div><div className="flex-1"><p className="text-xs font-bold">Business proposal</p><p className="text-[10px] text-slate-400">Presentation · Preview</p></div><Check size={16} className="text-emerald-500"/></div></div>
            </div>
          </div>
          <div className="absolute -left-7 top-16 hidden rounded-2xl border border-white/15 bg-[#132b50]/90 p-4 shadow-xl backdrop-blur md:block"><div className="flex items-center gap-2 text-xs font-bold"><span className="grid h-8 w-8 place-items-center rounded-lg bg-cyan-400/15 text-cyan-300"><WandSparkles size={17}/></span> Smart creation</div><p className="mt-2 text-[10px] text-blue-100/60">From idea to first draft</p></div>
          <div className="absolute -right-5 bottom-12 hidden rounded-2xl border border-white/15 bg-[#132b50]/90 p-4 shadow-xl backdrop-blur md:block"><div className="flex items-center gap-2 text-xs font-bold"><span className="grid h-8 w-8 place-items-center rounded-lg bg-emerald-400/15 text-emerald-300"><ShieldCheck size={17}/></span> Your work, organised</div><p className="mt-2 text-[10px] text-blue-100/60">One place for every document</p></div>
        </div>
      </div>
    </section>

    <section className="border-b border-slate-100 bg-white py-7"><div className="shell grid grid-cols-2 gap-5 text-center md:grid-cols-4"><div><p className="brand-font text-2xl font-extrabold text-[#10264c]">Academic</p><p className="mt-1 text-xs text-slate-500">Create with clarity</p></div><div><p className="brand-font text-2xl font-extrabold text-[#10264c]">Business</p><p className="mt-1 text-xs text-slate-500">Work professionally</p></div><div><p className="brand-font text-2xl font-extrabold text-[#10264c]">Templates</p><p className="mt-1 text-xs text-slate-500">Design your way</p></div><div><p className="brand-font text-2xl font-extrabold text-[#10264c]">Workspace</p><p className="mt-1 text-xs text-slate-500">Stay organised</p></div></div></section>

    <section id="academic" className="py-20"><div className="shell"><div className="max-w-2xl"><span className="text-xs font-extrabold uppercase tracking-[.2em] text-blue-600">01 / Academic Studio</span><h2 className="brand-font mt-4 text-3xl font-extrabold tracking-tight text-[#10264c] sm:text-4xl">Make your next big idea a polished presentation.</h2><p className="mt-4 leading-7 text-slate-500">From lecture notes to project defence, bring your academic work together with tools designed to help you plan, write and present.</p></div><div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{tools.slice(0,3).map((t,i)=><article key={t.title} className="card-hover rounded-2xl border border-slate-200 p-6"><div className={`grid h-12 w-12 place-items-center rounded-xl ${t.color}`}><t.icon size={22}/></div><h3 className="mt-5 font-bold text-slate-900">{t.title}</h3><p className="mt-2 text-sm leading-6 text-slate-500">{t.desc}</p><a href="#templates" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-blue-600">Explore tool <ArrowRight size={15}/></a></article>)}</div></div></section>

    <section id="business" className="bg-[#f5f8fc] py-20"><div className="shell grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr]"><div><span className="text-xs font-extrabold uppercase tracking-[.2em] text-blue-600">02 / Business Studio</span><h2 className="brand-font mt-4 text-3xl font-extrabold tracking-tight text-[#10264c] sm:text-4xl">Professional paperwork, without the busywork.</h2><p className="mt-4 leading-7 text-slate-500">Create business documents that look consistent, clear and ready to share. Flexible fields make NEXORA useful across industries and professions.</p><ul className="mt-7 space-y-3 text-sm text-slate-600">{["Invoices with automatic calculations","Quotations, estimates and receipts","Purchase orders and delivery notes","Custom logos, payment details and currencies","PDF-ready layouts and document history"].map(x=><li key={x} className="flex items-center gap-3"><span className="grid h-5 w-5 place-items-center rounded-full bg-emerald-100 text-emerald-700"><Check size={13}/></span>{x}</li>)}</ul><a href="#templates" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#10264c] px-5 py-3 text-sm font-bold text-white hover:bg-blue-700">Explore business templates <ArrowRight size={16}/></a></div><div className="soft-shadow rounded-[26px] border border-slate-200 bg-white p-5 sm:p-7"><div className="flex items-center justify-between border-b border-slate-100 pb-5"><div><p className="text-xs font-bold uppercase tracking-wider text-slate-400">Invoice preview</p><h3 className="brand-font mt-1 text-xl font-extrabold text-[#10264c]">INVOICE <span className="text-blue-600">#NX-001</span></h3></div><div className="grid h-11 w-11 place-items-center rounded-xl bg-blue-600 text-white"><ReceiptText/></div></div><div className="grid grid-cols-2 gap-5 py-6 text-xs"><div><p className="font-bold text-slate-800">FROM</p><p className="mt-2 text-slate-500">Your Business Name</p><p className="text-slate-400">Accra, Ghana</p></div><div><p className="font-bold text-slate-800">BILL TO</p><p className="mt-2 text-slate-500">Customer Name</p><p className="text-slate-400">Customer address</p></div></div><div className="rounded-xl bg-slate-50 p-4"><div className="grid grid-cols-[1fr_auto_auto] gap-4 border-b border-slate-200 pb-3 text-[10px] font-bold uppercase text-slate-400"><span>Description</span><span>Qty</span><span>Amount</span></div><div className="grid grid-cols-[1fr_auto_auto] gap-4 py-3 text-xs"><span className="font-semibold">Professional services</span><span>2</span><span>GHS 2,500</span></div><div className="grid grid-cols-[1fr_auto_auto] gap-4 py-3 text-xs"><span className="font-semibold">Consultation</span><span>1</span><span>GHS 750</span></div><div className="mt-2 flex justify-between border-t border-slate-200 pt-4 text-sm font-extrabold"><span>Total</span><span className="text-blue-700">GHS 3,250.00</span></div></div><p className="mt-4 text-[10px] text-slate-400">Illustrative preview · customise business and payment details</p></div></div></section>

    <section id="templates" className="py-20"><div className="shell"><div className="flex flex-col justify-between gap-6 md:flex-row md:items-end"><div><span className="text-xs font-extrabold uppercase tracking-[.2em] text-blue-600">03 / Design Library</span><h2 className="brand-font mt-4 text-3xl font-extrabold tracking-tight text-[#10264c] sm:text-4xl">A style for every kind of work.</h2><p className="mt-3 max-w-xl leading-7 text-slate-500">Explore professional starting points and customise the look to match your work.</p></div><div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1"><button onClick={()=>{setActiveTab("slides");setFilter("All");setQuery("")}} className={`rounded-lg px-4 py-2.5 text-sm font-bold ${activeTab==="slides"?"bg-white text-blue-700 shadow-sm":"text-slate-500"}`}><Presentation className="mr-2 inline" size={15}/> Slides</button><button onClick={()=>{setActiveTab("invoice");setFilter("All");setQuery("")}} className={`rounded-lg px-4 py-2.5 text-sm font-bold ${activeTab==="invoice"?"bg-white text-blue-700 shadow-sm":"text-slate-500"}`}><FileText className="mr-2 inline" size={15}/> Invoices</button></div></div>
      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"><div className="flex flex-wrap gap-2">{categories.map(c=><button key={c} onClick={()=>setFilter(c)} className={`rounded-full px-4 py-2 text-xs font-bold ${filter===c?"bg-[#10264c] text-white":"bg-slate-100 text-slate-600 hover:bg-slate-200"}`}>{c}</button>)}</div><label className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5 text-slate-400"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Find a template..." className="w-full bg-transparent text-sm text-slate-700 outline-none sm:w-44"/></label></div>
      <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{filtered.map((t,i)=><TemplateCard key={t.name} item={t} index={i} kind={activeTab}/>)}</div>
      <div className="mt-8 rounded-2xl border border-blue-100 bg-blue-50/70 p-5 sm:flex sm:items-center sm:justify-between"><div><p className="font-bold text-[#10264c]">A growing professional library</p><p className="mt-1 text-sm text-slate-600">Our architecture is designed to support thousands of style combinations across categories.</p></div><span className="mt-3 inline-flex items-center gap-2 text-xs font-bold text-blue-700 sm:mt-0"><Layers3 size={16}/> Expandable template system</span></div>
    </div></section>

    <section id="workspace" className="bg-[#08162f] py-20 text-white"><div className="shell grid items-center gap-10 lg:grid-cols-[1fr_auto]"><div><span className="text-xs font-extrabold uppercase tracking-[.2em] text-cyan-300">04 / My Workspace</span><h2 className="brand-font mt-4 max-w-2xl text-3xl font-extrabold sm:text-4xl">Everything you create, in one organised place.</h2><p className="mt-4 max-w-xl leading-7 text-blue-100/65">A central home for your presentations, academic documents and business paperwork. Save, revisit and keep your work moving.</p><div className="mt-7 flex flex-wrap gap-3 text-sm text-blue-100/80"><span className="rounded-full border border-white/15 px-4 py-2">Saved documents</span><span className="rounded-full border border-white/15 px-4 py-2">Folders</span><span className="rounded-full border border-white/15 px-4 py-2">Recent activity</span><span className="rounded-full border border-white/15 px-4 py-2">Downloads</span></div></div><div className="grid h-36 w-36 place-items-center rounded-[32px] border border-white/15 bg-white/5 text-cyan-300"><FolderOpen size={62} strokeWidth={1.2}/></div></div></section>

    <section className="py-20"><div className="shell text-center"><span className="text-xs font-extrabold uppercase tracking-[.2em] text-blue-600">One platform. More possibilities.</span><h2 className="brand-font mx-auto mt-4 max-w-2xl text-3xl font-extrabold text-[#10264c] sm:text-4xl">Bring your next idea to NEXORA.</h2><p className="mx-auto mt-4 max-w-xl leading-7 text-slate-500">A workspace designed to help students, professionals and businesses create with confidence.</p><a href="#academic" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-4 text-sm font-bold text-white shadow-xl shadow-blue-600/20 hover:bg-blue-700">Explore the platform <ArrowRight size={17}/></a></div></section>

    <footer className="border-t border-slate-100 bg-[#f7f9fc] py-9"><div className="shell flex flex-col justify-between gap-5 sm:flex-row sm:items-center"><div><Logo/><p className="mt-3 text-xs text-slate-500">CREATE. TRANSFORM. ACHIEVE.</p></div><p className="text-xs text-slate-400">© {new Date().getFullYear()} NEXORA. All rights reserved.</p><div className="flex gap-5 text-xs font-semibold text-slate-500"><a href="#academic">Academic</a><a href="#business">Business</a><a href="#templates">Templates</a></div></div></footer>
    {notice&&<div role="status" className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-xl bg-[#10264c] px-5 py-3 text-sm font-semibold text-white shadow-2xl">{notice}</div>}
  </main>;
}