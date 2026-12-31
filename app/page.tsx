import { hero, land } from "./art";
import content from "./content.json";
import { Art } from "./components/art";
import { Clock, ResumeButtons, ViewResume } from "./components/client";
import { Dispatch } from "./components/dispatch";
import { Header } from "./components/header";
import { Motion } from "./components/motion";
import { LangProvider, T, type Text } from "./components/lang";

const logo = (name: string) => content.logos.find((l) => l.name === name)!.src;

// BSES and L&T sit four tiles apart, so the moving window shows one of them at a time.
const rest = content.logos.map((l) => l.name).filter((n) => n !== "BSES" && n !== "L&T Construction");
const reel = ["BSES", ...rest.slice(0, 3), "L&T Construction", ...rest.slice(3)];

function List({ items, className }: { items: { title: Text; body: Text }[]; className: string }) {
  return (
    <dl className={className}>
      {items.map((c) => <div key={c.title.en} className="glass"><dt>{c.title.en === "Education" && <img className="school" src="/logos/nit-patna.png" alt="NIT Patna logo" />}<T {...c.title} />{c.title.en === "Leadership" && <span className="ieee"><img src="/logos/ieee.png" alt="IEEE" /><img src="/logos/ieee-pes.png" alt="IEEE Power & Energy Society" /></span>}</dt><dd><T {...c.body} /></dd></div>)}
    </dl>
  );
}

export default function Home() {
  return (
    <LangProvider>
      <Header />
      <Motion />
      <main id="top">
        <div className="stage">
        <div className="wrap hero">
          <div className="intro">
          <h1><T en="Aryan Ranjan" hi="आर्यन रंजन" /></h1>
          <div>
            <p className="lead"><T en="I work in the Power Management Group at BSES Yamuna Power Limited (BYPL), helping plan, schedule and settle the power that serves Central and East Delhi." hi="मैं BSES यमुना पावर लिमिटेड (BYPL) के पावर मैनेजमेंट ग्रुप में काम करता हूँ, जहाँ मध्य और पूर्वी दिल्ली को मिलने वाली बिजली की योजना, शेड्यूलिंग और सेटलमेंट में सहयोग करता हूँ।" /></p>
              <div className="cta">
              <a className="primary" href="#contact"><T en="Get in touch" hi="संपर्क करें" /></a>
              <ViewResume />
            </div>
          </div>
          </div>
          <div className="me">
            <span className="photo"><img src="/photo.jpg" alt="Aryan Ranjan" /></span>
            <ol className="path glass">
              <li><a href="#about">
                <span className="mark"><img src="/logos/nit-patna.png" alt="" /></span>
                <span><b><T en="NIT Patna" hi="एनआईटी पटना" /></b><T en="B.Tech EE, 2022–26" hi="बी.टेक EE, 2022–26" /></span>
              </a></li>
              <li><a href="#experience">
                <span className="mark bses"><img src={logo("BSES")} alt="BSES" /></span>
                <span><b><T en="BSES Delhi" hi="BSES दिल्ली" /></b><T en="GET since Sep 2026" hi="सितंबर 2026 से GET" /></span>
              </a></li>
            </ol>
          </div>
        </div>
        <div className="scene">
        <Art svg={hero} className="view" />
        <a className="worked glass" href="#experience">
          <span><T en="Worked with" hi="इनके साथ काम किया" /></span>
          <span className="reel"><span className="marks">
            {[...reel, ...reel].map((name, n) => {
              const first = n < reel.length && reel.indexOf(name) === n;
              return <span key={n} className={first ? "logo" : "logo copy"} aria-hidden={!first || undefined}><img src={logo(name)} alt={first ? name : ""} /></span>;
            })}
          </span></span>
        </a>
        </div>
        </div>
        <div className="wrap">
        <Dispatch />

        <section id="work">
          <h2><T en="What I do at BSES" hi="BSES में मेरा काम" /></h2>
          <div>
            <List className="work" items={content.work} />
            <h3><T en="Acts and regulations I study" hi="अधिनियम और विनियम जिनका मैं अध्ययन करता हूँ" /></h3>
            <List className="rows" items={content.acts} />
          </div>
        </section>

        <section id="experience">
          <h2><T en="Experience" hi="अनुभव" /></h2>
          <div>
            <ol>
              {content.jobs.map((j) => (
                <li key={j.title.en} className="glass">
                  <span className="logo"><img src={logo(j.org)} alt="" /></span>
                  <div><h3><T {...j.title} /></h3><p><T {...j.body} /></p></div>
                  <span className="when"><T {...j.when} /></span>
                </li>
              ))}
            </ol>
            <h3><T en="Also worked with" hi="इनके साथ भी काम किया" /></h3>
            <div className="also">{content.also.map((n) => <span key={n} className="logo"><img src={logo(n)} alt={n} /></span>)}</div>
          </div>
        </section>

        <section id="resume">
          <h2><T en="Resume" hi="रिज़्यूमे" /></h2>
          <div className="resume glass">
            <ViewResume className="thumb"><img src="/resume-page-1.jpg" alt="Open Resume" /></ViewResume>
            <div>
              <h3><T en="One-Page Resume" hi="एक पेज का रिज़्यूमे" /></h3>
              <p><T en="My power management experience, skills, education and achievements on a single page." hi="मेरा पावर मैनेजमेंट अनुभव, कौशल, शिक्षा और उपलब्धियाँ, एक ही पेज पर।" /></p>
              <div className="cta"><ResumeButtons /></div>
            </div>
          </div>
        </section>

        <section id="about">
          <h2><T en="About" hi="परिचय" /></h2>
          <div>
            <figure className="convocation glass">
              <img src="/convocation.jpg" width="1100" height="756" loading="lazy" alt="Aryan Ranjan receiving his B.Tech degree certificate on stage at the NIT Patna convocation" />
              <figcaption><T en="Receiving my B.Tech in Electrical Engineering at the NIT Patna convocation, 2026." hi="एनआईटी पटना के दीक्षांत समारोह, 2026 में इलेक्ट्रिकल इंजीनियरिंग की बी.टेक डिग्री प्राप्त करते हुए।" /></figcaption>
            </figure>
            <p className="lead"><T en="Electrical Engineering graduate from NIT Patna (2022–2026), now working in power management at BSES Delhi. Before this I worked across site engineering, edtech operations and marketing." hi="एनआईटी पटना से इलेक्ट्रिकल इंजीनियरिंग स्नातक (2022–2026), अभी BSES दिल्ली में पावर मैनेजमेंट में कार्यरत। इससे पहले साइट इंजीनियरिंग, एडटेक ऑपरेशंस और मार्केटिंग में काम किया।" /></p>
            <ul className="results">
              {content.results.map((r) => <li key={r.value} className="glass"><strong>{r.value}</strong><T {...r.label} /></li>)}
            </ul>
            <List className="rows" items={content.about} />
          </div>
        </section>
        </div>
        <Art svg={land} />
      </main>

      <footer id="contact">
        <div className="wrap">
          <h2><T en="Let’s connect" hi="संपर्क करें" /></h2>
          <p><T en="Happy to talk about power markets, distribution analytics and renewable integration." hi="पावर मार्केट, वितरण एनालिटिक्स और नवीकरणीय एकीकरण पर बात करने के लिए स्वागत है।" /></p>
          <a className="mail" href="mailto:ar@aryanranjan.com">ar@aryanranjan.com</a>
          <div className="contacts">
            <a href="https://wa.me/918796235171" target="_blank" rel="noopener"><span>WhatsApp</span><b>+91 87962 35171</b></a>
            <a href="tel:+918796235171"><span>Phone</span><b>+91 87962 35171</b></a>
            <a href="https://www.linkedin.com/in/aryanranjan2005/" target="_blank" rel="noopener"><span>LinkedIn</span><b>aryanranjan2005</b></a>
            <a href="https://www.instagram.com/aryanranjan2005/" target="_blank" rel="noopener"><span>Instagram</span><b>aryanranjan2005</b></a>
            <a href="https://github.com/aryanranjan2005" target="_blank" rel="noopener"><span>GitHub</span><b>aryanranjan2005</b></a>
            <a href="mailto:aryanranjan2005@gmail.com"><span>Gmail</span><b>aryanranjan2005@gmail.com</b></a>
          </div>
          <p className="place"><T en="Based in Delhi, India" hi="दिल्ली, भारत" /></p>
          <div className="end"><span>© 2026 Aryan Ranjan</span><Clock /></div>
        </div>
      </footer>
      <div className="cv"><img src="/resume-page-1.jpg" alt="Resume of Aryan Ranjan, page 1" /></div>
    </LangProvider>
  );
}
