import {
  about,
  achievements,
  certifications,
  conferences,
  education,
  experience,
  leadership,
  nav,
  profile,
  projects,
  research,
  scholarships,
  skillGroups,
  stats,
  type Project,
  type ProjectCategory,
  type Role,
} from '../data/portfolio';

/** Escape text for safe interpolation into HTML. */
const esc = (s: string): string =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

const icon = (name: string, cls = ''): string =>
  `<i data-lucide="${name}" class="${cls}" aria-hidden="true"></i>`;

const sectionHead = (index: string, label: string, id: string, title: string, lede?: string): string => `
  <header class="section-head" data-reveal="head">
    <span class="section-head__index" aria-hidden="true" data-parallax="-0.06">${index}</span>
    <p class="eyebrow"><span class="eyebrow__num">${index}</span><span class="eyebrow__rule"></span>${esc(label)}</p>
    <h2 class="section-title" id="${id}" data-split>${title}</h2>
    ${lede ? `<p class="section-lede">${esc(lede)}</p>` : ''}
  </header>`;

const themeToggle = (withLabel = false): string => `
  <button class="theme-toggle${withLabel ? ' theme-toggle--labelled' : ''}" type="button" data-theme-toggle aria-label="Switch to light theme">
    ${icon('sun', 'theme-toggle__sun')}${icon('moon', 'theme-toggle__moon')}
    ${withLabel ? '<span class="theme-toggle__text">Theme</span>' : ''}
  </button>`;

const external = (href: string): string => `href="${esc(href)}" target="_blank" rel="noopener noreferrer"`;

/* ---------------------------------------------------------------- Navigation */

export function renderNav(): void {
  const links = nav
    .map(
      (n) =>
        `<li><a class="nav__link" href="#${n.id}" data-nav="${n.id}"><span>${n.label}</span></a></li>`,
    )
    .join('');
  document.getElementById('nav-links')!.innerHTML = links;

  document.getElementById('mobile-links')!.innerHTML = nav
    .map(
      (n, i) =>
        `<li style="--i:${i}"><a class="mobile-menu__link" href="#${n.id}" data-nav="${n.id}"><span class="mobile-menu__num">0${i + 1}</span>${n.label}</a></li>`,
    )
    .join('');

  document.getElementById('mobile-foot')!.innerHTML = `
    ${themeToggle(true)}
    <a class="btn btn--primary" href="${esc(profile.resumePdf)}" download>${icon('download')}<span>Download Resume</span></a>
    <div class="mobile-menu__social">
      <a href="mailto:${esc(profile.email)}">${esc(profile.email)}</a>
      <a ${external(profile.linkedin)}>LinkedIn ${icon('arrow-up-right')}</a>
    </div>`;

  (document.getElementById('nav-resume') as HTMLAnchorElement).href = profile.resumePdf;
}

/* ---------------------------------------------------------------- Hero */

function socialLinks(): string {
  const items = [
    `<a class="social" href="mailto:${esc(profile.email)}" aria-label="Email ${esc(profile.name)}">${icon('mail')}</a>`,
    `<a class="social" ${external(profile.linkedin)} aria-label="LinkedIn profile">${icon('linkedin')}</a>`,
  ];
  if (profile.github) {
    items.push(`<a class="social" ${external(profile.github)} aria-label="GitHub profile">${icon('github')}</a>`);
  }
  return items.join('');
}

/** Splits a word into per-letter spans for the staggered hero reveal (screen readers get the h1 aria-label). */
const letters = (word: string, start: number, step = 0.035): string =>
  [...word]
    .map((ch, i) => `<span class="char" style="--d:${(start + i * step).toFixed(3)}s">${esc(ch)}</span>`)
    .join('');

export function renderHero(): void {
  const [first = '', ...rest] = profile.name.split(' ');
  const last = rest.join(' ');
  const bba = education.find((e) => e.detail);

  document.getElementById('home')!.innerHTML = `
    <div class="hero__bg" aria-hidden="true">
      <div class="hero__grid" data-parallax="0.15"></div>
      <div class="hero__glow"></div>
      <svg class="hero__line" viewBox="0 0 1200 400" preserveAspectRatio="none">
        <path d="M0 330 C 120 320, 170 250, 260 262 S 400 300, 470 230 S 610 170, 690 196 S 820 120, 900 118 S 1050 60, 1200 40" />
      </svg>
    </div>

    <div class="container hero__inner">
      <div class="hero__copy">
        <ul class="hero__status" aria-label="Status">
          ${profile.status
            .map((s, i) => `<li class="chip chip--status" style="--d:${0.15 + i * 0.08}s">${i === 0 ? '<span class="pulse" aria-hidden="true"></span>' : ''}${esc(s)}</li>`)
            .join('')}
        </ul>

        <h1 class="hero__title" id="hero-title" aria-label="${esc(profile.name)}">
          <span class="line" aria-hidden="true">${letters(first, 0.25)}</span>
          <span class="line line--accent" aria-hidden="true"><span class="hero__title-accent">${letters(last, 0.25 + first.length * 0.035)}</span><span class="char hero__period" style="--d:${(0.32 + first.length * 0.035).toFixed(3)}s">.</span></span>
        </h1>

        <p class="hero__role fade-up" style="--d:.75s">
          <span class="mono">${esc(profile.role)}</span>
          <span class="hero__role-sep" aria-hidden="true"></span>
          <span>${esc(profile.headline)}</span>
        </p>

        <p class="hero__intro fade-up" style="--d:.85s">${esc(profile.intro)}</p>

        <div class="hero__ctas fade-up" style="--d:.95s">
          <a class="btn btn--primary" href="#projects" data-magnetic><span>View Projects</span> ${icon('arrow-right')}</a>
          <a class="btn btn--outline" href="${esc(profile.resumePdf)}" download data-magnetic>${icon('download')} <span>Download Resume</span></a>
          <div class="hero__social">${socialLinks()}</div>
        </div>
      </div>

      <div class="hero__visual">
        <span class="hero__word" data-parallax="-0.08" aria-hidden="true">Finance</span>
        <div class="hero__ambient" aria-hidden="true"></div>
        <div class="hero__photo-wrap" data-parallax="0.05">
          <figure class="hero__photo">
            <img class="hero__img hero__img--studio" src="${esc(profile.portrait.studio)}"
                 srcset="${esc(profile.portrait.studioSmall)} 360w, ${esc(profile.portrait.studio)} ${profile.portrait.studioWidth}w"
                 sizes="(max-width: 720px) 300px, 440px"
                 width="${profile.portrait.studioWidth}" height="${profile.portrait.studioHeight}"
                 alt="${esc(profile.portrait.alt)}" fetchpriority="high" decoding="async" />
            <img class="hero__img hero__img--cutout" src="${esc(profile.portrait.src)}"
                 srcset="${esc(profile.portrait.srcSmall)} 360w, ${esc(profile.portrait.src)} ${profile.portrait.width}w"
                 sizes="(max-width: 720px) 300px, 440px"
                 width="${profile.portrait.width}" height="${profile.portrait.height}"
                 alt="${esc(profile.portrait.alt)}" decoding="async" />
          </figure>
        </div>
        ${
          bba
            ? `<div class="float-tag float-tag--a" data-parallax="-0.14" aria-hidden="true">
                <div class="float-tag__inner">
                  <span class="float-tag__value">${esc(bba.detail!.replace('CGPA ', ''))}</span>
                  <span class="float-tag__label"><span class="mono">CGPA</span>BBA Finance · ${esc(bba.institution)}</span>
                </div>
              </div>`
            : ''
        }
        <div class="float-tag float-tag--b" data-parallax="-0.22" aria-hidden="true">
          <div class="float-tag__inner">
            <span class="float-tag__icon">${icon('presentation')}</span>
            <span class="float-tag__label"><span class="mono">Research presented</span>${esc(research.presentedAt)}</span>
          </div>
        </div>
      </div>
    </div>

    <div class="container">
      <dl class="stats" data-reveal data-stagger>
        ${stats
          .map(
            (s) => `<div class="stat">
              <dt class="stat__label">${esc(s.label)}</dt>
              <dd class="stat__value" data-count="${esc(s.value)}">${esc(s.value)}</dd>
            </div>`,
          )
          .join('')}
      </dl>
    </div>`;
}

/* ---------------------------------------------------------------- About */

export function renderAbout(): void {
  const [lead, ...body] = about.paragraphs;
  document.getElementById('about')!.innerHTML = `
    <div class="container about">
      ${sectionHead('01', 'About', 'about-title', 'Numbers first, <em>story</em> second.')}
      <div class="about__grid">
        <div class="about__content">
          <div class="about__text">
            <p class="about__lead" data-reveal="right">${esc(lead ?? '')}</p>
            ${body.map((p, i) => `<p data-reveal="right" style="--d:${0.1 * (i + 1)}s">${esc(p)}</p>`).join('')}
          </div>
          <div class="about__aside">
            <div class="panel spot" data-reveal style="--d:.1s">
              <h3 class="panel__title">${icon('graduation-cap')} Education</h3>
              <ul class="edu-mini">
                ${education
                  .map(
                    (e) => `<li>
                      <span class="edu-mini__period mono">${esc(e.period)}</span>
                      <strong>${esc(e.institution)}</strong>
                      <span>${esc(e.degree)}${e.detail ? ` · <b class="accent">${esc(e.detail)}</b>` : ''}</span>
                    </li>`,
                  )
                  .join('')}
              </ul>
            </div>
            <div class="panel spot" data-reveal style="--d:.2s">
              <h3 class="panel__title">${icon('sparkles')} Career interests</h3>
              <ul class="tag-list" data-stagger>${about.interests.map((x) => `<li class="chip">${esc(x)}</li>`).join('')}</ul>
            </div>
          </div>
        </div>
      </div>
    </div>`;
}

/* ---------------------------------------------------------------- Skills */

export function renderSkills(): void {
  document.getElementById('skills')!.innerHTML = `
    <div class="container">
      ${sectionHead('02', 'Skills', 'skills-title', 'Toolkit &amp; <em>capabilities</em>', 'Grouped from the CV — no proficiency bars, just what has been put to work.')}
      <div class="skills">
        ${skillGroups
          .map(
            (g, i) => `<article class="skill-card spot" data-reveal="scale" style="--d:${i * 0.09}s">
              <div class="skill-card__head">
                <span class="skill-card__icon">${icon(g.icon)}</span>
                <span class="skill-card__index mono">${g.index}</span>
              </div>
              <h3 class="skill-card__title">${esc(g.title)}</h3>
              <p class="skill-card__blurb">${esc(g.blurb)}</p>
              <ul class="tag-list">${g.items.map((x) => `<li class="chip">${esc(x)}</li>`).join('')}</ul>
            </article>`,
          )
          .join('')}
      </div>
    </div>`;
}

/* ---------------------------------------------------------------- Projects */

function projectCover(p: Project, n: number): string {
  const entities = p.entities ?? [p.subject ?? p.title];
  return `<div class="cover" aria-hidden="true">
    <div class="cover__grid"></div>
    <span class="cover__index mono">P/${String(n).padStart(2, '0')}</span>
    <span class="cover__icon">${icon(p.icon)}</span>
    <ul class="cover__entities" data-entities="${entities.length}">${entities.map((e) => `<li>${esc(e)}</li>`).join('')}</ul>
    <span class="cover__meta mono">${esc(p.category)} · ${esc(p.year)}</span>
  </div>`;
}

function featuredCard(p: Project, n: number): string {
  return `<article class="feature spot" data-reveal style="--d:${(n === 1 ? 0 : (n - 2) * 0.12)}s">
    ${projectCover(p, n)}
    <div class="feature__body">
      <div class="feature__meta">
        <span class="mono">${esc(p.year)} · ${esc(p.institution)}</span>
        ${p.badge ? `<span class="badge">${icon('book-open-text')}${esc(p.badge)}</span>` : ''}
      </div>
      <h3 class="feature__title">${esc(p.title)}${p.subject ? ` <span>— ${esc(p.subject)}</span>` : ''}</h3>
      <p class="feature__desc">${esc(p.description)}</p>
      <ul class="tag-list tag-list--small">${p.methods.map((m) => `<li class="chip">${esc(m)}</li>`).join('')}</ul>
      ${
        p.links?.length
          ? `<div class="feature__links">${p.links.map((l) => `<a class="link-arrow" ${external(l.href)}>${esc(l.label)} ${icon('arrow-up-right')}</a>`).join('')}</div>`
          : ''
      }
    </div>
  </article>`;
}

function projectRow(p: Project, n: number): string {
  const id = `proj-${n}`;
  return `<li class="row" data-category="${esc(p.category)}">
    <button class="row__toggle" type="button" aria-expanded="false" aria-controls="${id}">
      <span class="row__num mono">/${String(n).padStart(2, '0')}</span>
      <span class="row__title">${esc(p.title)}${p.subject ? `<span class="row__subject"> — ${esc(p.subject)}</span>` : ''}</span>
      <span class="row__cat mono">${esc(p.category)}</span>
      <span class="row__year mono">${esc(p.year)}</span>
      <span class="row__icon">${icon('plus')}</span>
    </button>
    <div class="row__panel" id="${id}" role="region" aria-label="${esc(p.title)} details">
      <div class="row__panel-inner">
        <p>${esc(p.description)}</p>
        <div class="row__foot">
          <span class="mono">${esc(p.institution)}${p.context ? ` · ${esc(p.context)}` : ''}</span>
          <ul class="tag-list tag-list--small">${p.methods.map((m) => `<li class="chip">${esc(m)}</li>`).join('')}</ul>
        </div>
      </div>
    </div>
  </li>`;
}

export function renderProjects(): void {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);
  const cats = ['All', ...new Set(rest.map((p) => p.category))] as ('All' | ProjectCategory)[];

  document.getElementById('projects')!.innerHTML = `
    <div class="container">
      ${sectionHead('03', 'Projects', 'projects-title', 'Selected <em>work</em>', 'Academic and research projects from Christ University and Lovely Professional University.')}
      <div class="features">
        ${featured.map((p, i) => featuredCard(p, i + 1)).join('')}
      </div>

      <div class="archive" data-reveal>
        <div class="archive__head">
          <h3 class="archive__title">More projects <span class="mono">(${rest.length})</span></h3>
          <div class="filters" role="group" aria-label="Filter projects by category">
            ${cats
              .map(
                (c, i) => `<button class="filter" type="button" data-filter="${esc(c)}" aria-pressed="${i === 0}">${esc(c)}</button>`,
              )
              .join('')}
          </div>
        </div>
        <p class="visually-hidden" id="filter-status" role="status" aria-live="polite"></p>
        <ul class="rows">${rest.map((p, i) => projectRow(p, featured.length + i + 1)).join('')}</ul>
      </div>
    </div>`;
}

/* ---------------------------------------------------------------- Research & conferences */

export function renderResearch(): void {
  document.getElementById('research')!.innerHTML = `
    <div class="container">
      ${sectionHead('04', 'Research', 'research-title', 'Research &amp; <em>conferences</em>')}
      <div class="research">
        <div class="research__main-wrap" data-reveal="clip">
          <article class="research__main spot">
            <span class="research__quote" aria-hidden="true">“</span>
            <span class="badge">${icon('presentation')} Research presentation</span>
            <p class="research__kicker mono">Research topic</p>
            <h3 class="research__title">${esc(research.title)}</h3>
            <p class="research__summary">${esc(research.summary)}</p>
            <dl class="research__meta">
              <div><dt class="mono">Presented at</dt><dd>${esc(research.presentedAt)}</dd></div>
              <div><dt class="mono">Type</dt><dd>Research presentation</dd></div>
            </dl>
          </article>
        </div>
        <div class="research__side">
          ${conferences
            .map(
              (c, i) => `<article class="conf spot" data-initial="${esc(c.name.charAt(0))}" data-reveal="right" style="--d:${0.15 + i * 0.1}s">
                <span class="conf__icon">${icon('users')}</span>
                <p class="conf__kicker mono">Conference participation</p>
                <h3 class="conf__name">${esc(c.name)}</h3>
                <p class="conf__summary">${esc(c.summary)}</p>
              </article>`,
            )
            .join('')}
        </div>
      </div>
    </div>`;
}

/* ---------------------------------------------------------------- Experience */

function timelineItem(r: Role, i: number): string {
  return `<li class="tl__item" data-reveal="left" style="--d:${i * 0.15}s">
    <div class="tl__when mono">${esc(r.period ?? '')}</div>
    <div class="tl__card spot">
      <div class="tl__head">
        <h3 class="tl__org">${esc(r.organisation)}</h3>
        <span class="mono tl__role">${esc(r.role)}${r.location ? ` · ${esc(r.location)}` : ''}</span>
      </div>
      <ul class="tl__points">${r.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
    </div>
  </li>`;
}

export function renderExperience(): void {
  document.getElementById('experience')!.innerHTML = `
    <div class="container">
      ${sectionHead('05', 'Experience', 'experience-title', 'Internships &amp; <em>leadership</em>')}
      <div class="exp">
        <div>
          <h3 class="sub-title">${icon('briefcase-business')} Internships</h3>
          <ol class="tl">${experience.map(timelineItem).join('')}</ol>
        </div>
        <div>
          <h3 class="sub-title">${icon('users')} Leadership</h3>
          <ul class="lead-list">
            ${leadership
              .map(
                (r, i) => `<li class="lead spot" data-reveal="right" style="--d:${i * 0.1}s">
                  <span class="lead__role mono">${esc(r.role)}</span>
                  <h4 class="lead__org">${esc(r.organisation)}</h4>
                  <p>${esc(r.points[0] ?? '')}</p>
                </li>`,
              )
              .join('')}
          </ul>
        </div>
      </div>
    </div>`;
}

/* ---------------------------------------------------------------- Education */

export function renderEducation(): void {
  document.getElementById('education')!.innerHTML = `
    <div class="container">
      ${sectionHead('06', 'Education', 'education-title', 'Academic <em>foundation</em>')}
      <div class="edu">
        ${education
          .map(
            (e, i) => `<article class="edu-card spot${e.current ? ' edu-card--current' : ''}" data-reveal="${i === 0 ? 'left' : 'right'}" style="--d:${i * 0.1}s">
              <div class="edu-card__top">
                <span class="mono">${esc(e.period)}</span>
                ${e.current ? '<span class="chip chip--status"><span class="pulse" aria-hidden="true"></span>Current</span>' : ''}
              </div>
              <h3 class="edu-card__inst">${esc(e.institution)}</h3>
              <p class="edu-card__degree">${esc(e.degree)}</p>
              <div class="edu-card__foot">
                <span>${icon('map-pin')} ${esc(e.location)}</span>
                ${e.detail ? `<span class="edu-card__score">${esc(e.detail)}</span>` : ''}
              </div>
            </article>`,
          )
          .join('')}
      </div>
    </div>`;
}

/* ---------------------------------------------------------------- Scholarships */

export function renderScholarships(): void {
  document.getElementById('scholarships')!.innerHTML = `
    <div class="container">
      ${sectionHead('07', 'Scholarships', 'scholarships-title', 'Scholarships &amp; <em>academic recognition</em>')}
      <div class="scholarships">
        ${scholarships
          .map(
            (sch, i) => `<article class="scholar spot" data-reveal="scale" style="--d:${i * 0.12}s">
              <span class="scholar__seal" aria-hidden="true">${icon('award')}</span>
              <p class="scholar__kicker mono">Scholarship recipient</p>
              <h3 class="scholar__inst">${esc(sch.institution)}</h3>
              <p class="scholar__prog">${esc(sch.programme)}</p>
              <p class="scholar__text">${esc(sch.recognition)}</p>
              <span class="scholar__num" aria-hidden="true">0${i + 1}</span>
            </article>`,
          )
          .join('')}
      </div>
    </div>`;
}

/* ---------------------------------------------------------------- Credentials */

export function renderCredentials(): void {
  document.getElementById('credentials')!.innerHTML = `
    <div class="container">
      ${sectionHead('08', 'Credentials', 'credentials-title', 'Certifications &amp; <em>achievements</em>')}
      <div class="creds">
        <ul class="cert-grid" data-reveal data-stagger>
          ${certifications
            .map(
              (c) => `<li class="cert-card spot">
                <div class="cert-card__top">
                  <span class="cert-card__issuer mono">${esc(c.issuer)}</span>
                  ${c.year ? `<span class="cert-card__year mono">${esc(c.year)}</span>` : ''}
                </div>
                <p class="cert-card__title">${esc(c.title)}</p>
              </li>`,
            )
            .join('')}
        </ul>
        <div class="achievements">
          ${achievements
            .map(
              (a, i) => `<article class="achievement spot" data-reveal="scale" style="--d:${0.15 + i * 0.12}s">
                <span class="achievement__icon">${icon(a.icon)}</span>
                <p>${esc(a.title)}</p>
                <span class="mono">${esc(a.period)}</span>
              </article>`,
            )
            .join('')}
        </div>
      </div>
    </div>`;
}

/* ---------------------------------------------------------------- Contact + footer */

export function renderContact(): void {
  document.getElementById('contact')!.innerHTML = `
    <div class="container contact__inner">
      <span class="contact__ambient" aria-hidden="true"></span>
      <p class="eyebrow" data-reveal><span class="eyebrow__num">09</span><span class="eyebrow__rule"></span>Contact</p>
      <h2 class="contact__title" id="contact-title" data-reveal="head" data-split>Let’s talk <em>finance</em>.</h2>
      <p class="contact__lede" data-reveal>
        Whether it’s an opportunity, a research question or a conversation about markets and corporate finance,
        the quickest way to reach me is by email.
      </p>
      <div class="contact__email" data-reveal>
        <a class="contact__mail" href="mailto:${esc(profile.email)}?subject=${encodeURIComponent('Hello Moganaprasath')}">${esc(profile.email)}</a>
        <button class="copy-btn" type="button" data-copy="${esc(profile.email)}" aria-label="Copy email address">
          ${icon('copy', 'copy-btn__copy')}${icon('check', 'copy-btn__done')}<span class="copy-btn__label">Copy</span>
        </button>
      </div>
      <ul class="contact__links" data-reveal data-stagger>
        <li><a data-magnetic class="contact-link" href="mailto:${esc(profile.email)}">${icon('mail')}<span>Email</span>${icon('arrow-up-right')}</a></li>
        <li><a data-magnetic class="contact-link" ${external(profile.linkedin)}>${icon('linkedin')}<span>LinkedIn</span>${icon('arrow-up-right')}</a></li>
        ${profile.github ? `<li><a data-magnetic class="contact-link" ${external(profile.github)}>${icon('github')}<span>GitHub</span>${icon('arrow-up-right')}</a></li>` : ''}
        <li><a data-magnetic class="contact-link" href="${esc(profile.resumePdf)}" download>${icon('file-text')}<span>Resume (PDF)</span>${icon('download')}</a></li>
      </ul>
    </div>`;

  document.getElementById('site-footer')!.innerHTML = `
    <div class="container footer" data-reveal>
      <a class="brand" href="#home"><span class="brand__mark" aria-hidden="true">MV</span><span class="brand__name">${esc(profile.name)}</span></a>
      <p class="footer__note">© <span id="year"></span> ${esc(profile.name)}. Finance · Financial Analysis · Investment Research.</p>
      <a class="footer__top link-underline" href="#home">Back to top ${icon('arrow-up-right')}</a>
    </div>`;
  document.getElementById('year')!.textContent = String(new Date().getFullYear());
}
