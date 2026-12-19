import { FREELANCE_LINKS } from '../constants'
import { motion } from 'framer-motion'

const Freelance = () => {
  return (
    <section id='hire' className='scroll-mt-8 border-b border-neutral-900 pb-20'>
      <motion.h2
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -100 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className='my-20 text-center text-4xl'
      >
        Hire Me
      </motion.h2>
      <p className='mx-auto mb-10 max-w-xl text-center text-neutral-400'>
        Available for freelance projects. Reach out directly, or hire me through one of these platforms.
      </p>
      <div className='flex flex-wrap justify-center gap-6'>
        {FREELANCE_LINKS.map(({ href, label, icon: Icon, color, blurb }) => (
          <motion.a
            key={label}
            href={href}
            target='_blank'
            rel='noopener noreferrer'
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 40 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className='flex w-full max-w-xs flex-col items-center gap-4 rounded-2xl border border-neutral-800 bg-neutral-900/50 p-8 text-center transition-colors hover:border-purple-400'
          >
            <Icon className={`text-5xl ${color}`} aria-hidden='true' />
            <span className='text-xl font-semibold text-white'>Hire me on {label}</span>
            <span className='text-sm text-neutral-400'>{blurb}</span>
          </motion.a>
        ))}
      </div>
    </section>
  )
}

export default Freelance
