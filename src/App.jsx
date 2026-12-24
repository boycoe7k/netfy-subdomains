import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check, CircleHelp, Code2, Globe2, Layers3, LockKeyhole, Menu, Moon, Network, ShieldCheck, Sparkles, Sun, Zap } from "lucide-react";
import Globe from "./Globe.jsx";

const DOMAIN = "netfy.co.zw";
const cleanLabel = value => value.toLowerCase().trim();

export default function App() {
  const [label,setLabel] = useState("");
  const [status,setStatus] = useState("idle");
  const [message,setMessage] = useState("");
  const [mobileOpen,setMobileOpen] = useState(false);
  const [theme,setTheme] = useState(() => localStorage.getItem("netfy-theme") || "dark");
  const [isTransitioning,setIsTransitioning] = useState(false);
  const fqdn = label ? cleanLabel(label)+"."+DOMAIN : "yourname."+DOMAIN;

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("netfy-theme", theme);
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "light" ? "#e8f5ef" : "#07130f");
  }, [theme]);

  function navigateTo(target) {
    setMobileOpen(false);
    setIsTransitioning(true);
    window.setTimeout(() => {
      document.querySelector(target)?.scrollIntoView({ behavior: "smooth", block: "start" });
      window.setTimeout(() => setIsTransitioning(false), 420);
    }, 90);
  }

  async function checkDomain(event) {
    event.preventDefault();
    const normalized = cleanLabel(label);
    if (!/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(normalized)) {
      setStatus("error"); setMessage("Use 1–63 letters, numbers or hyphens. No spaces."); return;
    }
    setStatus("checking"); setMessage("");
    try {
      const response = await fetch("/api/check",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({label:normalized})});
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Availability check is temporarily unavailable.");
      setStatus(data.available ? "available" : "taken");
      setMessage(data.available ? "This name is available to request." : "This subdomain is already in use.");
    } catch(error) { setStatus("error"); setMessage(error.message || "Could not check this name."); }
  }

  return <div className="site-shell">
    <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
    <header className="topbar wrap">
      <a className="brand" href="#"><span className="brand-mark"><Globe2 size={21}/></span><span>netfy<span className="brand-dot">.</span></span></a>
      <nav className={mobileOpen ? "nav-links open" : "nav-links"}>
        <a href="#how" onClick={e=>{e.preventDefault();navigateTo("#how");}}>How it works</a><a href="#features" onClick={e=>{e.preventDefault();navigateTo("#features");}}>Features</a><a href="#faq" onClick={e=>{e.preventDefault();navigateTo("#faq");}}>FAQ</a>
      </nav>
      <div className="nav-actions"><a className="nav-login" href="#dashboard">Dashboard <ArrowUpRight size={14}/></a><button className="theme-toggle" onClick={()=>setTheme(theme === "dark" ? "light" : "dark")} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`} title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}>{theme === "dark" ? <Sun size={16}/> : <Moon size={16}/>}</button><button className="mobile-menu" onClick={()=>setMobileOpen(!mobileOpen)} aria-label="Toggle navigation"><Menu/></button></div>
    </header>
    {isTransitioning && <motion.div className="transition-veil" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} />}
    <motion.main initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{duration:.7,ease:[.22,1,.36,1]}}>
      <section className="hero wrap">
        <div className="hero-copy">
          <motion.div className="eyebrow" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.6}}><span className="live-dot"/> YOUR SPACE ON THE INTERNET</motion.div>
          <motion.h1 initial={{opacity:0,y:22}} animate={{opacity:1,y:0}} transition={{duration:.7,delay:.08}}>Make your name<br/><span>known online.</span></motion.h1>
          <motion.p className="hero-description" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.25}}>A home for your next big idea. Claim a free Netfy subdomain and give your project a link worth remembering.</motion.p>
          <motion.form className="domain-form" onSubmit={checkDomain} initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:.35}}>
            <div className="input-line"><span className="input-prefix">https://</span><input value={label} onChange={e=>{setLabel(e.target.value.replace(/[^a-zA-Z0-9-]/g,"").slice(0,63));setStatus("idle");setMessage("");}} placeholder="yourname" aria-label="Choose a subdomain"/><span className="input-suffix">.{DOMAIN}</span></div>
            <button className="check-button" type="submit" disabled={!label || status==="checking"}>{status==="checking" ? "Checking..." : <>Check availability <ArrowRight size={17}/></>}</button>
            {message && <div className={"form-message "+status}>{status==="available"?<Check size={15}/>:<CircleHelp size={15}/>} {message}</div>}
          </motion.form>
          <div className="hero-meta"><span><ShieldCheck size={15}/> Free to claim</span><span><Zap size={15}/> Fast setup</span><span><LockKeyhole size={15}/> Secure by design</span></div>
        </div>
        <motion.div className="hero-visual" initial={{opacity:0,scale:.88}} animate={{opacity:1,scale:1}} transition={{duration:1,delay:.2}}>
          <div className="visual-orbit orbit-a"/><div className="visual-orbit orbit-b"/><Globe/>
          <div className="floating-card card-domain"><span className="mini-icon"><Globe2 size={15}/></span><div><small>YOUR DOMAIN</small><strong>{fqdn}</strong></div><span className="card-status"/></div>
          <div className="floating-card card-secure"><span className="secure-icon"><ShieldCheck size={17}/></span><div><strong>Protected by design</strong><small>DNS managed securely</small></div></div>
          <div className="visual-caption"><span/> GLOBAL NETWORK · NETFY DNS</div>
        </motion.div>
      </section>
      <section className="trust-strip wrap"><span>BUILT FOR WHAT'S NEXT</span><div><Code2/> Developers</div><div><Layers3/> Creators</div><div><Network/> Startups</div><div><Globe2/> The open web</div></section>
      <section className="section wrap" id="features"><div className="section-heading"><div className="eyebrow">THE NETFY ADVANTAGE</div><h2>Everything you need.<br/><span>Nothing in your way.</span></h2></div>
        <div className="feature-grid">{[{icon:Globe2,title:"A name of your own",desc:"Get a clean subdomain under netfy.co.zw for your project, portfolio or idea."},{icon:Zap,title:"Quick DNS setup",desc:"A streamlined request flow with DNS provisioning handled securely in the background."},{icon:ShieldCheck,title:"Built with security in mind",desc:"Protected server-side credentials, ownership checks and sensible validation."}].map((item,i)=><motion.article className="feature-card" key={item.title} whileHover={{y:-6}} transition={{duration:.2}}><div className="feature-icon"><item.icon size={21}/></div><span className="feature-number">0{i+1}</span><h3>{item.title}</h3><p>{item.desc}</p></motion.article>)}</div>
      </section>
      <section className="how-section" id="how"><div className="wrap how-inner"><div><div className="eyebrow">SIMPLE BY DESIGN</div><h2>From idea to URL<br/><span>in a few steps.</span></h2><p className="section-description">A straightforward path to getting your project online with a memorable Netfy address.</p></div><div className="steps">{[["01","Choose your name","Find a subdomain that fits your project."],["02","Verify and request","Sign in and confirm ownership before provisioning."],["03","Connect your project","Point your subdomain to a supported destination."]].map(s=><div className="step" key={s[0]}><b>{s[0]}</b><div><h3>{s[1]}</h3><p>{s[2]}</p></div></div>)}</div></div></section>
      <section className="cta-section wrap" id="dashboard"><div className="cta-card"><div className="cta-glow"/><div className="eyebrow"><Sparkles size={14}/> YOUR NEXT PROJECT STARTS HERE</div><h2>Give your idea<br/><span>a place to live.</span></h2><p>One good name can be the beginning of something big.</p><a href="#" onClick={e=>{e.preventDefault();window.scrollTo({top:0,behavior:"smooth"});}} className="cta-button">Find your subdomain <ArrowRight size={17}/></a></div></section>
    </motion.main>
    <footer className="footer wrap"><a className="brand" href="#"><span className="brand-mark"><Globe2 size={18}/></span><span>netfy<span className="brand-dot">.</span></span></a><span>© {new Date().getFullYear()} Netfy. A product of Moonix Tech.</span><a href="https://netfy.co.zw">Main Netfy site <ArrowUpRight size={13}/></a></footer>
  </div>;
}
