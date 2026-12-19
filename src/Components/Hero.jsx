import { HERO_CONTENT } from '../constants'
import profilePic from '../assets/profile-main.jpg'
import { motion } from 'framer-motion'

const container = (delay) => ({
  hidden: { x: -100, opacity: 0 },
  visible: { x: 0, opacity: 1, transition: { duration: 0.5, delay } },
})

const Hero = () => {
  return (
    <section id='top' className='border-b border-neutral-900 pb-4 lg:mb-36'>
      <div className='flex flex-wrap'>
        <div className='w-full lg:w-1/2'>
          <div className='flex flex-col items-center lg:items-start'>
            <motion.h1
              variants={container(0)}
              initial='hidden'
              animate='visible'
              className='pb-16 text-6xl font-thin tracking-tight lg:mt-16 lg:text-8xl'
            >
              Syed Abdullah
            </motion.h1>
            <motion.span
              variants={container(0.5)}
              initial='hidden'
              animate='visible'
              className='bg-gradient-to-r from-pink-300 via-slate-500 to-purple-500 bg-clip-text text-3xl tracking-tight text-transparent'
            >
              Full Stack Developer
            </motion.span>
            <motion.p
              variants={container(1)}
              initial='hidden'
              animate='visible'
              className='my-2 max-w-xl py-6 text-xl font-light tracking-tighter'
            >
              {HERO_CONTENT}
            </motion.p>
            <motion.div
              variants={container(1.2)}
              initial='hidden'
              animate='visible'
              className='mb-10 flex flex-wrap gap-4'
            >
              <a
                href='#contact'
                className='rounded-full bg-purple-600 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-purple-500'
              >
                Get in touch
              </a>
              <a
                href='#projects'
                className='rounded-full border border-neutral-700 px-6 py-3 text-sm font-medium transition-colors hover:border-purple-400 hover:text-white'
              >
                View my work
              </a>
            </motion.div>
          </div>
        </div>
        <div className='w-full lg:w-1/2 lg:p-10'>
          <div className='flex justify-center'>
            <motion.img
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 1, delay: 1.2 }}
              className='rounded-lg'
              src={profilePic}
              alt='Syed Abdullah'
              width={480}
              height={480}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
