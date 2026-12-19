import { CONTACT } from '../constants'
import { motion } from 'framer-motion'

const Contacts = () => {
  return (
    <section id='contact' className='scroll-mt-8 border-b border-neutral-900 pb-20'>
      <motion.h2
        whileInView={{ opacity: 1, x: 0 }}
        initial={{ opacity: 0, x: 100 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className='my-10 text-center text-4xl'
      >
        Get in Touch
      </motion.h2>
      <div className='flex flex-col items-center gap-3 text-center tracking-tighter'>
        <a className='text-2xl hover:text-white' href={`tel:${CONTACT.phoneNo.replace(/\s/g, '')}`}>
          {CONTACT.phoneNo}
        </a>
        <a className='border-b text-2xl hover:text-white' href={`mailto:${CONTACT.email}`}>
          {CONTACT.email}
        </a>
      </div>
    </section>
  )
}

export default Contacts
