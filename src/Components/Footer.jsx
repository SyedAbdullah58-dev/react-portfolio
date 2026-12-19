import { SOCIAL_LINKS } from '../constants'

const Footer = () => {
  return (
    <footer className='flex flex-col items-center gap-4 py-10 text-sm text-neutral-500'>
      <div className='flex gap-4 text-xl'>
        {SOCIAL_LINKS.map(({ href, label, icon: Icon }) => (
          <a
            key={href}
            href={href}
            target='_blank'
            rel='noopener noreferrer'
            aria-label={label}
            className='transition-colors hover:text-purple-400'
          >
            <Icon aria-hidden='true' />
          </a>
        ))}
      </div>
      <p>&copy; {new Date().getFullYear()} Syed Abdullah. Built with React, Tailwind CSS and Framer Motion.</p>
    </footer>
  )
}

export default Footer
