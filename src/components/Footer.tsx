import { contacts } from '../data/content'

export function Footer() {
  return (
    <footer className="border-t border-mist-gray bg-pure-white">
      <div className="shell flex flex-col items-start justify-between gap-4 py-6 sm:flex-row sm:items-center">
        <a
          href="#top"
          className="font-display text-[16px] font-semibold tracking-[0.12em] text-inkwell uppercase no-underline"
        >
          Lane
        </a>
        <div className="flex flex-wrap items-center gap-4 text-[12px] text-smoke">
          <a href="#services" className="no-underline hover:text-inkwell">
            Услуги
          </a>
          <a href="#about" className="no-underline hover:text-inkwell">
            О нас
          </a>
          <a href="#book" className="no-underline hover:text-inkwell">
            Запись
          </a>
          <a href={contacts.phoneHref} className="no-underline hover:text-inkwell">
            {contacts.phone}
          </a>
          <a
            href={contacts.telegram}
            target="_blank"
            rel="noreferrer"
            className="no-underline hover:text-ember-orange"
          >
            Telegram
          </a>
          <a
            href={contacts.vk}
            target="_blank"
            rel="noreferrer"
            className="no-underline hover:text-ember-orange"
          >
            VK
          </a>
        </div>
        <p className="caption">© {new Date().getFullYear()} LANE</p>
      </div>
    </footer>
  )
}
