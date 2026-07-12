import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import { profile } from '../data/content.js'

export default function Footer() {
  return (
    <footer className="border-t border-(--color-border) py-8">
      <div className="mx-auto max-w-6xl px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-(--color-text-dim)">
          Made with <span className="text-red-400">❤</span> by {profile.name} · © {new Date().getFullYear()}
        </p>
        <div className="flex items-center gap-3">
          {[
            { icon: FiGithub, href: profile.github },
            { icon: FiLinkedin, href: profile.linkedin },
            { icon: FiMail, href: `mailto:${profile.email}` },
          ].map(({ icon: Icon, href }, i) => (
            <a
              key={i}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="grid place-items-center h-9 w-9 rounded-full glass hover:-translate-y-0.5 hover:text-(--color-blue) transition-all"
            >
              <Icon size={15} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
