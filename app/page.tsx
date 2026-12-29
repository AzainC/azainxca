"use client";

import { useEffect, useState } from "react";
import { EstateDemo, ClinicDemo, AgencyDemo } from "./premium";
import { Portfolio } from "./portfolio";
import { BookingDemo, InvoiceDemo, RestaurantDemo } from "./business";
import { courtyardArt } from "./premium-art-extra";

const arch = courtyardArt;
const items = [
  { name: "Linen gift box", sku: "BX-001", category: "Packaging", stock: 144, min: 30, site: "Warehouse" },
  { name: "Ceramic vessel", sku: "CV-023", category: "Homeware", stock: 12, min: 20, site: "Dubai" },
  { name: "Amber candle", sku: "CN-014", category: "Homeware", stock: 88, min: 15, site: "Dubai" },
  { name: "Cotton bag", sku: "BG-022", category: "Packaging", stock: 8, min: 25, site: "Warehouse" },
  { name: "Stone tray", sku: "TR-011", category: "Homeware", stock: 56, min: 10, site: "Sharjah" },
  { name: "Gift card", sku: "GC-010", category: "Packaging", stock: 215, min: 40, site: "Sharjah" },
];

function Operations() {
  const [stock,setStock]=useState(items);
  const [search,setSearch]=useState("");
  const [location,setLocation]=useState("All locations");
  const [low,setLow]=useState(false);
  const [sort,setSort]=useState(false);
  const list=stock.filter(i=>(i.name+" "+i.sku).toLowerCase().includes(search.toLowerCase())&&(location==="All locations"||i.site===location)&&(!low||i.stock<i.min));
  if(sort) list.sort((a,b)=>a.stock-b.stock);
  return <main className="ops-demo"><div className="demo-bar"><a href="#work">← Portfolio</a><span>Interactive concept · sample data</span></div><header className="ops-header"><strong>FIELDWORK<span>.</span></strong><span>Inventory management</span></header><section className="ops-body"><div className="ops-title"><div><p className="eyebrow">Stock control</p><h1>Inventory overview</h1><p>Monitor stock across locations and adjust quantities.</p></div><button onClick={()=>{setStock(items);setSearch("");setLocation("All locations");setLow(false);setSort(false)}}>Reset demo</button></div><div className="ops-metrics"><div><small>Total units</small><b>{stock.reduce((n,i)=>n+i.stock,0)}</b><p>Across all locations</p></div><div><small>Products</small><b>{stock.length}</b><p>Active SKUs</p></div><div><small>Needs attention</small><b>{stock.filter(i=>i.stock<i.min).length}</b><p>Below reorder level</p></div></div><div className="ops-panel"><div className="ops-controls"><input aria-label="Search inventory" placeholder="Search products or SKU" value={search} onChange={e=>setSearch(e.target.value)}/><select aria-label="Location" value={location} onChange={e=>setLocation(e.target.value)}>{["All locations","Warehouse","Dubai","Sharjah"].map(s=><option key={s}>{s}</option>)}</select><button className={low?"active":""} aria-pressed={low} onClick={()=>setLow(!low)}>Low stock only</button><button className={sort?"active":""} aria-pressed={sort} onClick={()=>setSort(!sort)}>Sort by quantity</button></div><div className="table-scroll"><table><thead><tr><th>Product</th><th>Location</th><th>Quantity</th><th>Status</th><th>Adjust stock</th></tr></thead><tbody>{list.map(i=><tr key={i.sku}><td><strong>{i.name}</strong><small>{i.sku} · {i.category}</small></td><td>{i.site}</td><td>{i.stock}</td><td><span className={"status "+(i.stock<i.min?"warning":"")}>{i.stock<i.min?"Low stock":"In stock"}</span></td><td><div className="adjust"><button aria-label={"Decrease "+i.name} disabled={i.stock===0} onClick={()=>setStock(s=>s.map(x=>x.sku===i.sku?{...x,stock:Math.max(0,x.stock-1)}:x))}>−</button><button aria-label={"Increase "+i.name} onClick={()=>setStock(s=>s.map(x=>x.sku===i.sku?{...x,stock:x.stock+1}:x))}>+</button></div></td></tr>)}</tbody></table>{!list.length&&<p className="empty">No products match your filters.</p>}</div></div><p className="demo-note">This is a fictional, front-end demonstration. Changes are temporary and no company data is used.</p></section></main>;
}
function Atelier() {
 const [step,setStep]=useState("Residential");
 const [sent,setSent]=useState(false);
 return <main className="atelier-demo"><div className="demo-bar"><a href="#work">← Portfolio</a><span>Fictional studio · concept website</span></div><header className="atelier-nav"><strong>FORME<span> / </span>STUDIO</strong><a href="#atelier-inquiry" onClick={e=>{e.preventDefault();document.getElementById("atelier-inquiry")?.scrollIntoView({behavior:"smooth"})}}>Start a project ↗</a></header><section className="atelier-hero"><div><p className="eyebrow">Architecture & interiors</p><h1>Spaces<br/>to live <em>in.</em></h1><p>A considered approach to everyday life. Natural materials, quiet forms and meaningful spaces.</p><button onClick={()=>document.getElementById("atelier-inquiry")?.scrollIntoView({behavior:"smooth"})}>Explore your project ↓</button></div><figure><img src={arch} alt="An illustrative contemporary courtyard residence"/><figcaption>Original illustrative concept imagery.</figcaption></figure></section><section className="atelier-intro"><p className="eyebrow">The approach</p><h2>Rooted in context.<br/><em>Designed for people.</em></h2><p>From a first conversation to the details that make a space feel like home, we imagine environments with purpose and restraint.</p></section><section className="atelier-form" id="atelier-inquiry"><div><p className="eyebrow">Project inquiry</p><h2>Let’s begin<br/>with a conversation.</h2><p>Choose a project type and explore the inquiry experience. No message is transmitted.</p></div><form onSubmit={e=>{e.preventDefault();setSent(true)}}><label>Project type</label><div className="type-options">{["Residential","Commercial","Interior design"].map(t=><button type="button" className={step===t?"chosen":""} aria-pressed={step===t} key={t} onClick={()=>{setStep(t);setSent(false)}}>{t}</button>)}</div><label htmlFor="demo-name">Name</label><input id="demo-name" required placeholder="Your name" onChange={()=>setSent(false)}/><label htmlFor="demo-email">Email</label><input id="demo-email" type="email" required placeholder="you@example.com" onChange={()=>setSent(false)}/><label htmlFor="demo-brief">Tell us about your project</label><textarea id="demo-brief" rows={3} placeholder="Location, scope, ambitions…" onChange={()=>setSent(false)}/><button className="atelier-submit" type="submit">Preview inquiry ↗</button>{sent&&<p className="success" role="status">Your {step.toLowerCase()} inquiry is ready. Demo only — no details were sent.</p>}</form></section></main>;
}
export default function Home(){
 const [view,setView]=useState("");
 useEffect(()=>{const update=()=>{const hash=window.location.hash;const target=hash.startsWith("#demo-")?hash.slice(6):"";setView(target);if(target)window.scrollTo({top:0,behavior:"instant"})};update();window.addEventListener("hashchange",update);return()=>window.removeEventListener("hashchange",update)},[]);
 useEffect(()=>{if(view){window.scrollTo({top:0,behavior:"instant"});const h=document.querySelector("h1");if(h)document.title=h.textContent+" — Azain Akil concept";}else{document.title="Azain Akil — Designer & Developer";if(window.location.hash==="#work")document.getElementById("work")?.scrollIntoView({behavior:"instant"})}},[view]);
 return view==="booking"?<BookingDemo/>:view==="invoice"?<InvoiceDemo/>:view==="restaurant"?<RestaurantDemo/>:view==="atelier"?<Atelier/>:view==="operations"?<Operations/>:view==="estate"?<EstateDemo/>:view==="clinic"?<ClinicDemo/>:view==="agency"?<AgencyDemo/>:<Portfolio/>;
}
