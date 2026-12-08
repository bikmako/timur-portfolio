import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react'
import { LazyMotion, MotionConfig, domAnimation, m } from 'framer-motion'
import {
  ArrowDown, ArrowLeft, ArrowUp, ArrowUpRight, Braces, Code2,
  Github, Globe2, LayoutDashboard, MessageCircle, Route, Send, ShieldCheck, Workflow, X,
} from 'lucide-react'
import { contact, github, projects, type Project } from './projects'

const imagePath = (file: string) => `./media/${file}`
const caseHash = (project: Project) => `#case-${project.id}`

const services = [
  { icon: Globe2, title: 'Сайты', text: 'Лендинги, корпоративные сайты и каталоги. От структуры страниц до запуска.' },
  { icon: Code2, title: 'Веб-приложения', text: 'Личные кабинеты, рабочие панели и сервисы с логикой под ваши процессы.' },
  { icon: Send, title: 'Telegram-боты', text: 'Боты для заявок, уведомлений, модерации и интеграций с вашими сервисами.' },
  { icon: Workflow, title: 'CRM и автоматизация', text: 'Учёт, отчёты и интеграции, которые сокращают ручной перенос данных.' },
]

const steps = [
  { title: 'Обсуждаем задачу', text: 'Разбираемся, кто будет пользоваться продуктом и какую задачу он должен решить.' },
  { title: 'Согласуем план', text: 'Определяем сценарии, состав первой версии, сроки и стоимость.' },
  { title: 'Разрабатываю', text: 'Показываю рабочие версии по ходу проекта и вношу согласованные правки.' },
  { title: 'Запускаем', text: 'Проверяю ключевые сценарии, размещаю продукт и передаю исходники и инструкции.' },
]

function External({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}</a>
}

function SectionLabel({ children }: { children: ReactNode }) {
  return <p className="section-label"><span aria-hidden="true" />{children}</p>
}

function Reveal({ children }: { children: ReactNode }) {
  return (
    <m.div
      className="project-reveal"
      initial={{ y: 18, opacity: 0.88 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.52, ease: [0.2, 0.65, 0.3, 1] }}
    >
      {children}
    </m.div>
  )
}

function Artwork({ project, full = false }: { project: Project; full?: boolean }) {
  if (project.image) {
    return (
      <div className={`art art--${project.id}${full ? ' art--full' : ''}`}>
        {project.id === 'phonebooks' && (
          <span className="art-note"><LayoutDashboard size={14} /> Рабочий экран</span>
        )}
        {project.id === 'profi-drive' && (
          <div className="profi-word" aria-hidden="true">Профи<br />Драйв<span>.</span></div>
        )}
        <div className={project.id === 'phonebooks' ? 'browser-shot' : 'mobile-shot'}>
          {project.id === 'phonebooks' && (
            <div className="browser-bar" aria-hidden="true"><i /><i /><i /><span>PhoneBooks 2.0</span></div>
          )}
          <img
            src={imagePath(project.image)}
            alt={project.imageAlt}
            width={project.id === 'phonebooks' ? 1440 : 786}
            height={project.id === 'phonebooks' ? 860 : 1580}
            loading={project.id === 'phonebooks' ? 'eager' : 'lazy'}
            decoding="async"
          />
        </div>
      </div>
    )
  }

  return (
    <div className={`art art--${project.id}`} aria-hidden="true">
      {project.id === 'genguard' && (
        <div className="bot-composition">
          <div className="bot-header"><span className="bot-avatar"><ShieldCheck /></span><div><strong>GenGuard</strong><small>Панель модерации</small></div><Send size={18} /></div>
          <div className="bot-message">Управление сообществом</div>
          <div className="bot-controls"><span>Мои группы</span><span>Проверка подписки</span><span>Антиспам</span></div>
        </div>
      )}
      {project.id === 'devsolsearch' && (
        <div className="terminal">
          <div className="terminal-bar"><Braces size={16} /><span>DevSolSearch</span><i /></div>
          <div className="terminal-body">
            <div className="terminal-prompt"><span>›</span> Анализ Solana</div>
            <div><span>01</span> Токены</div>
            <div><span>02</span> Аккаунты</div>
            <div><span>03</span> Мониторинг<span className="cursor" /></div>
          </div>
        </div>
      )}
      {project.id === 'ash-drive' && (
        <div className="ash-composition"><Route strokeWidth={1.3} /><span>Аш<br />Драйв<span>.</span></span></div>
      )}
      <span className="art-note">{project.id === 'ash-drive' ? 'Обложка кейса' : 'Иллюстрация сценария'}</span>
    </div>
  )
}

function ProjectCard({ project, index, open }: { project: Project; index: number; open: (event: MouseEvent<HTMLAnchorElement>, project: Project) => void }) {
  return (
    <article className={`project project--${project.id}`}>
      <Reveal>
        <a className="project-link" href={caseHash(project)} onClick={event => open(event, project)} aria-label={`Открыть кейс «${project.name}»`}>
          <div className="project-media">
            <Artwork project={project} />
            <span className="project-arrow" aria-hidden="true"><ArrowUpRight /></span>
          </div>
          <div className="project-info">
            <p className="project-meta"><span>{String(index + 1).padStart(2, '0')}</span>{project.type}{project.demo && <span className="demo">Демо</span>}</p>
            <h3>{project.name}</h3>
            <p className="project-description">{project.description}</p>
          </div>
        </a>
      </Reveal>
    </article>
  )
}

function CaseDialog({ project, close, restoreFocus }: {
  project: Project | undefined
  close: () => void
  restoreFocus: () => void
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const element = dialog.current
    if (!element || !project) return
    element.showModal()
    element.scrollTop = 0
    heading.current?.focus({ preventScroll: true })
    return () => element.close()
  }, [project])

  return (
    <dialog
      className="case-dialog"
      ref={dialog}
      aria-labelledby="case-title"
      onClose={restoreFocus}
      onCancel={event => { event.preventDefault(); close() }}
      onClick={event => { if (event.target === event.currentTarget) close() }}
    >
      {project && (
        <div className="case-inner">
          <div className="case-bar">
            <button type="button" className="case-back" onClick={close}><ArrowLeft size={17} /> К проектам</button>
            <button type="button" className="case-close" aria-label="Закрыть кейс" onClick={close}><X size={22} /></button>
          </div>
          <div className="case-header">
            <p className="project-meta">{project.type}{project.demo && <span className="demo">Демо</span>}</p>
            <h2 id="case-title" ref={heading} tabIndex={-1}>{project.name}</h2>
            <p>{project.description}</p>
          </div>
          <Artwork project={project} full />
          <div className="case-details">
            <div><h3>Задача</h3><p>{project.task}</p></div>
            <div><h3>Решение</h3><p>{project.solution}</p></div>
            <div><h3>Функциональность</h3><ul>{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul></div>
          </div>
          {(project.live || project.source) && (
            <div className="case-links">
              {project.live && <External className="button button--primary" href={project.live}>Открыть {project.demo ? 'демо' : 'приложение'}<ArrowUpRight size={19} /></External>}
              {project.source && <External className="text-link" href={project.source}>Репозиторий<ArrowUpRight size={16} /></External>}
            </div>
          )}
        </div>
      )}
    </dialog>
  )
}

export default function App() {
  const [active, setActive] = useState<Project>()
  const trigger = useRef<HTMLAnchorElement | null>(null)

  useEffect(() => {
    function syncCase() {
      const match = projects.find(project => caseHash(project) === window.location.hash)
      setActive(match)
    }
    syncCase()
    window.addEventListener('hashchange', syncCase)
    return () => window.removeEventListener('hashchange', syncCase)
  }, [])

  function open(event: MouseEvent<HTMLAnchorElement>, project: Project) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return
    event.preventDefault()
    trigger.current = event.currentTarget
    window.history.pushState({ portfolioCase: true }, '', caseHash(project))
    setActive(project)
  }

  function close() {
    if (window.history.state?.portfolioCase) {
      window.history.back()
      return
    }

    window.history.replaceState(null, '', '#projects')
    document.getElementById('projects')?.scrollIntoView()
    setActive(undefined)
  }

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        <a href="#main" className="skip-link">К содержанию</a>
        <header className="site-header" id="top">
          <div className="shell header-inner">
            <a href="#top" className="brand" aria-label="Тимур, на главную"><span className="brand-mark">Т.</span><span className="brand-name">Тимур</span></a>
            <nav aria-label="Основная навигация">
              <a href="#projects">Проекты</a>
              <a href="#services">Услуги</a>
              <a href="#process">Этапы</a>
              <a href="#contact" className="nav-contact">Контакты<ArrowUpRight size={14} /></a>
            </nav>
          </div>
        </header>
        <main className="shell" id="main">
          <section className="hero" aria-labelledby="hero-title">
            <SectionLabel>Независимый разработчик</SectionLabel>
            <div className="hero-grid">
              <div>
                <h1 id="hero-title">Тимур<span>.</span></h1>
              </div>
              <div className="hero-aside">
                <p>Разрабатываю сайты, веб-приложения и Telegram-ботов. Создаю CRM и автоматизирую рабочие процессы бизнеса.</p>
                <a className="button button--primary" href="#contact">Обсудить проект<ArrowUpRight size={20} /></a>
              </div>
            </div>
            <div className="hero-footer">
              <a href="#projects"><ArrowDown size={16} /> Смотреть работы</a>
              <External href={github}>GitHub <ArrowUpRight size={15} /></External>
            </div>
          </section>

          <section id="projects" className="projects section" aria-labelledby="projects-title">
            <div className="section-heading">
              <div><SectionLabel>Портфолио</SectionLabel><h2 id="projects-title">Избранные проекты</h2></div>
              <span className="section-count" aria-label="Пять кейсов">01 — 05</span>
            </div>
            <div className="project-grid">
              {projects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} open={open} />)}
            </div>
          </section>

          <section id="services" className="section editorial" aria-labelledby="services-title">
            <div className="editorial-heading">
              <SectionLabel>Направления</SectionLabel><h2 id="services-title">Услуги</h2>
            </div>
            <div className="editorial-list services-list">
              {services.map(({ icon: Icon, title, text }) => (
                <div className="service-row" key={title}>
                  <span className="service-icon"><Icon size={23} strokeWidth={1.65} /></span>
                  <div><h3>{title}</h3><p>{text}</p></div>
                </div>
              ))}
            </div>
          </section>

          <section id="process" className="section editorial" aria-labelledby="process-title">
            <div className="editorial-heading">
              <SectionLabel>От задачи до запуска</SectionLabel><h2 id="process-title">Этапы работы</h2>
            </div>
            <ol className="editorial-list process-list">
              {steps.map(({ title, text }, index) => (
                <li className="process-row" key={title}>
                  <span className="step-number">{String(index + 1).padStart(2, '0')}</span>
                  <div><h3>{title}</h3><p>{text}</p></div>
                </li>
              ))}
            </ol>
          </section>
        </main>

        <footer id="contact" className="contact" aria-labelledby="contact-title">
          <div className="shell contact-inner">
            <SectionLabel>Контакты</SectionLabel>
            <div className="contact-grid">
              <h2 id="contact-title">Обсудим<br />ваш проект<span>?</span></h2>
              <div>
                <p>Расскажите, что нужно разработать или автоматизировать. Обсудим задачу и определим, с чего начать.</p>
                <div className="contact-links">
                  {contact.telegram && <External className="button button--primary" href={`https://t.me/${contact.telegram}`}><MessageCircle size={19} /> Написать в Telegram<ArrowUpRight size={18} /></External>}
                  {contact.email && <a className="text-link" href={`mailto:${contact.email}`}>{contact.email}<ArrowUpRight size={17} /></a>}
                  <External className="text-link" href={github}><Github size={17} /> GitHub<ArrowUpRight size={17} /></External>
                </div>
              </div>
            </div>
            <div className="footer-line"><span>Тимур · Независимый разработчик</span><a href="#top">Наверх <ArrowUp size={16} /></a></div>
          </div>
        </footer>
        <CaseDialog project={active} close={close} restoreFocus={() => trigger.current?.focus({ preventScroll: true })} />
      </LazyMotion>
    </MotionConfig>
  )
}
