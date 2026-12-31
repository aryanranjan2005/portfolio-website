import Image from "next/image";
import { hero, land } from "./art";
import content from "./content.json";
import { Art } from "./components/art";
import { Clock, PrintResume, ResumeButtons, ViewResume } from "./components/client";
import { Dispatch } from "./components/dispatch";
import { Header } from "./components/header";
import { Motion } from "./components/motion";
import { LangProvider, T, type Text } from "./components/lang";

const logo = (name: string) => content.logos.find((l) => l.name === name)!;

// BSES and L&T stay fixed in the "Worked with" box; the other logos scroll below them.
const pinned = ["BSES", "L&T Construction"];
const reel = content.logos.map((l) => l.name).filter((n) => !pinned.includes(n));

function List({ items, className }: { items: { title: Text; body: Text; highlight?: Text }[]; className: string }) {
  return (
    <dl className={className}>
      {items.map((c) => (
        <div key={c.title.en} className="glass">
          <dt>
            {c.title.en === "Education" && (
              <img
                className="school"
                src="/logos/nit-patna.webp"
                width={180}
                height={180}
                loading="lazy"
                decoding="async"
                alt="NIT Patna logo"
              />
            )}
            <T {...c.title} />
            {c.title.en === "Leadership" && (
              <span className="ieee">
                <img src="/logos/ieee.webp" width={260} height={76} loading="lazy" decoding="async" alt="IEEE" />
                <img
                  src="/logos/ieee-pes.webp"
                  width={280}
                  height={195}
                  loading="lazy"
                  decoding="async"
                  alt="IEEE Power & Energy Society"
                />
              </span>
            )}
          </dt>
          <dd>
            {c.highlight && <strong className="highlight"><T {...c.highlight} /></strong>}
            <T {...c.body} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

export default function Home() {
  const bsesLogo = logo("BSES");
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
                <p className="lead">
                  <T
                    en="I work in the Power Management Group at BSES Yamuna Power Limited (BYPL), helping plan, schedule and settle the power that serves Central and East Delhi."
                    hi="मैं BSES यमुना पावर लिमिटेड (BYPL) के पावर मैनेजमेंट ग्रुप में काम करता हूँ, जहाँ मध्य और पूर्वी दिल्ली को मिलने वाली बिजली की योजना, शेड्यूलिंग और सेटलमेंट में सहयोग करता हूँ।"
                  />
                </p>
                <div className="cta">
                  <a className="primary" href="#contact"><T en="Get in touch" hi="संपर्क करें" /></a>
                  <ViewResume />
                </div>
              </div>
            </div>
            <div className="me">
              <span className="photo">
                <Image
                  src="/photo.webp"
                  alt="Aryan Ranjan"
                  width={640}
                  height={800}
                  preload
                  fetchPriority="high"
                  sizes="(max-width: 800px) 120px, (min-width: 1100px) 150px, 340px"
                />
              </span>
              <ol className="path glass">
                <li>
                  <a href="#about">
                    <span className="mark">
                      <img src="/logos/nit-patna.webp" width={180} height={180} decoding="async" alt="" />
                    </span>
                    <span>
                      <b><T en="NIT Patna" hi="एनआईटी पटना" /></b>
                      <T en="B.Tech EE'26" hi="बी.टेक EE'26" />
                    </span>
                  </a>
                </li>
                <li>
                  <a href="#experience">
                    <span className="mark bses">
                      <img src={bsesLogo.src} width={bsesLogo.w} height={bsesLogo.h} decoding="async" alt="BSES" />
                    </span>
                    <span>
                      <b><T en="BSES Delhi" hi="BSES दिल्ली" /></b>
                      <T en="GET since Sep 2026" hi="सितंबर 2026 से GET" />
                    </span>
                  </a>
                </li>
              </ol>
            </div>
          </div>
          <div className="scene">
            <Art svg={hero} className="view" />
            <a className="worked glass" href="#experience">
              <span><T en="Worked with" hi="इनके साथ काम किया" /></span>
              <span className="pinned">
                {pinned.map((name) => {
                  const item = logo(name);
                  return (
                    <span key={name} className="logo">
                      <img src={item.src} width={item.w} height={item.h} decoding="async" alt={name} />
                    </span>
                  );
                })}
              </span>
              <span className="reel">
                <span className="marks">
                  {[...reel, ...reel].map((name, n) => {
                    const first = n < reel.length && reel.indexOf(name) === n;
                    const item = logo(name);
                    return (
                      <span key={n} className={first ? "logo" : "logo copy"} aria-hidden={!first || undefined}>
                        <img
                          src={item.src}
                          width={item.w}
                          height={item.h}
                          loading="lazy"
                          decoding="async"
                          alt={first ? name : ""}
                        />
                      </span>
                    );
                  })}
                </span>
              </span>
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
                {content.jobs.map((j) => {
                  const item = logo(j.org);
                  return (
                    <li key={j.title.en} className="glass">
                      <span className="logo">
                        <img src={item.src} width={item.w} height={item.h} loading="lazy" decoding="async" alt="" />
                      </span>
                      <div>
                        <h3><T {...j.title} /></h3>
                        <p><T {...j.body} /></p>
                      </div>
                      <span className="when"><T {...j.when} /></span>
                    </li>
                  );
                })}
              </ol>
              <h3><T en="Also worked with" hi="इनके साथ भी काम किया" /></h3>
              <div className="also">
                {content.also.map((n) => {
                  const item = logo(n);
                  return (
                    <span key={n} className="logo">
                      <img src={item.src} width={item.w} height={item.h} loading="lazy" decoding="async" alt={n} />
                    </span>
                  );
                })}
              </div>
            </div>
          </section>

          <section id="resume">
            <h2><T en="Resume" hi="रिज़्यूमे" /></h2>
            <div className="resume glass">
              <ViewResume className="thumb">
                <Image
                  src="/resume-page-1-v2.webp"
                  alt="Open Resume"
                  width={1241}
                  height={1754}
                  loading="lazy"
                  sizes="(max-width: 800px) calc(100vw - 76px), 260px"
                />
              </ViewResume>
              <div>
                <h3><T en="One-Page Resume" hi="एक पेज का रिज़्यूमे" /></h3>
                <p>
                  <T
                    en="My power management experience, skills, education and achievements on a single page."
                    hi="मेरा पावर मैनेजमेंट अनुभव, कौशल, शिक्षा और उपलब्धियाँ, एक ही पेज पर।"
                  />
                </p>
                <div className="cta"><ResumeButtons /></div>
              </div>
            </div>
          </section>

          <section id="about">
            <h2><T en="About" hi="परिचय" /></h2>
            <div>
              <figure className="convocation glass">
                <Image
                  src="/convocation.webp"
                  width={1100}
                  height={758}
                  loading="lazy"
                  sizes="(max-width: 800px) calc(100vw - 40px), 580px"
                  alt="Aryan Ranjan receiving his B.Tech degree certificate on stage at the NIT Patna convocation"
                />
                <figcaption>
                  <T
                    en="Receiving my B.Tech in Electrical Engineering at the NIT Patna convocation, 2026."
                    hi="एनआईटी पटना के दीक्षांत समारोह, 2026 में इलेक्ट्रिकल इंजीनियरिंग की बी.टेक डिग्री प्राप्त करते हुए।"
                  />
                </figcaption>
              </figure>
              <p className="lead">
                <T
                  en="Electrical Engineering graduate from NIT Patna (2022–2026), now working in power management at BSES Delhi. Before this I worked across site engineering, edtech operations and marketing."
                  hi="एनआईटी पटना से इलेक्ट्रिकल इंजीनियरिंग स्नातक (2022–2026), अभी BSES दिल्ली में पावर मैनेजमेंट में कार्यरत। इससे पहले साइट इंजीनियरिंग, एडटेक ऑपरेशंस और मार्केटिंग में काम किया।"
                />
              </p>
              <ul className="results">
                {content.results.map((r) => (
                  <li key={r.value} className="glass">
                    <strong>{r.value}</strong>
                    <T {...r.label} />
                  </li>
                ))}
              </ul>
              <List className="rows" items={content.about} />
            </div>
          </section>
        </div>
        <Art svg={land} className="land-wrap" />
      </main>

      <footer id="contact">
        <div className="wrap">
          <h2><T en="Let’s connect" hi="संपर्क करें" /></h2>
          <p>
            <T
              en="Happy to talk about power markets, distribution analytics and renewable integration."
              hi="पावर मार्केट, वितरण एनालिटिक्स और नवीकरणीय एकीकरण पर बात करने के लिए स्वागत है।"
            />
          </p>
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
          <div className="end">
            <span>© 2026 Aryan Ranjan</span>
            <Clock />
          </div>
        </div>
      </footer>
      <PrintResume />
    </LangProvider>
  );
}
