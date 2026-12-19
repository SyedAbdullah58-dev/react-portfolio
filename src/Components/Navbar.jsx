import { NAV_LINKS, SOCIAL_LINKS } from '../constants'

const Navbar = () => {
  return (
    <nav className='mb-20 flex flex-wrap items-center justify-between gap-4 py-6'>
      <a href='#top' className='text-2xl font-semibold tracking-tight' aria-label='Back to top'>
        SA<span className='text-purple-400'>.</span>
      </a>
      <ul className='hidden items-center gap-6 text-sm text-neutral-400 md:flex'>
        {NAV_LINKS.map(({ href, label }) => (
          <li key={href}>
            <a href={href} className='transition-colors hover:text-white'>{label}</a>
          </li>
        ))}
      </ul>
      <div className='flex items-center gap-4 text-2xl'>
        {SOCIAL_LINKS.map(({ href, label, icon: Icon }) => (
          <a
            key={href}
            href={href}
            target='_blank'
            rel='noopener noreferrer'
            aria-label={label}
            title={label}
            className='transition-colors hover:text-purple-400'
          >
            <Icon aria-hidden='true' />
          </a>
        ))}
      </div>
    </nav>
  )
}

export default Navbar
