import { EXPERIENCES } from '../constants'
import { motion } from 'framer-motion'

const Experience = () => {
  return (
    <section id='experience' className='scroll-mt-8 border-b border-neutral-900 pb-4'>
      <motion.h2
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -100 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className='my-20 text-center text-4xl'
      >
        Experience
      </motion.h2>
      <div>
        {EXPERIENCES.map((experience) => (
          <div key={`${experience.role}-${experience.year}`} className='mb-12 flex flex-wrap lg:justify-center'>
            <motion.div
              whileInView={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0, x: -100 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className='w-full lg:w-1/4'
            >
              <p className='mb-2 text-sm text-neutral-400'>{experience.year}</p>
            </motion.div>
            <motion.div
              whileInView={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0, x: 100 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className='w-full max-w-xl lg:w-3/4'
            >
              <h3 className='mb-2 font-semibold'>
                {experience.role} - <span className='text-sm text-purple-100'>{experience.company}</span>
              </h3>
              <ul className='mb-4 list-disc space-y-1 pl-5 text-neutral-400'>
                {experience.description.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <div className='flex flex-wrap gap-2'>
                {experience.technologies.map((tech) => (
                  <span key={tech} className='rounded bg-neutral-900 px-2 py-1 text-sm font-medium text-purple-500'>
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Experience
