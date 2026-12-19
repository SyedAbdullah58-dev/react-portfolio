import { PROJECTS } from '../constants'
import { motion } from 'framer-motion'
import { FaGithub } from 'react-icons/fa'
import { FiExternalLink } from 'react-icons/fi'

const linkClass =
  'inline-flex items-center gap-2 rounded-full border border-neutral-700 px-4 py-1.5 text-sm transition-colors hover:border-purple-400 hover:text-white'

const Projects = () => {
  return (
    <section id='projects' className='scroll-mt-8 border-b border-neutral-900 pb-4'>
      <motion.h2
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -100 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className='my-20 text-center text-4xl'
      >
        Projects
      </motion.h2>
      <div>
        {PROJECTS.map((project) => (
          <div key={project.title} className='mb-16 flex flex-wrap lg:justify-center'>
            <motion.div
              whileInView={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0, x: -100 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className='flex w-full items-center lg:w-2/3 lg:justify-center'
            >
              <img
                width={700}
                height={400}
                loading='lazy'
                className='mb-6 rounded'
                src={project.image}
                alt={`Screenshot of ${project.title}`}
              />
            </motion.div>
            <motion.div
              whileInView={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0, x: 100 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className='w-full max-w-xl lg:w-3/4'
            >
              <h3 className='mb-2 font-semibold'>{project.title}</h3>
              <p className='mb-4 text-neutral-400'>{project.description}</p>
              <div className='mb-4 flex flex-wrap gap-2'>
                {project.technologies.map((tech) => (
                  <span key={tech} className='rounded bg-neutral-900 px-2 py-1 text-sm font-medium text-purple-500'>
                    {tech}
                  </span>
                ))}
              </div>
              {(project.github || project.demo) && (
                <div className='flex flex-wrap gap-3'>
                  {project.github && (
                    <a href={project.github} target='_blank' rel='noopener noreferrer' className={linkClass}>
                      <FaGithub aria-hidden='true' /> Code
                    </a>
                  )}
                  {project.demo && (
                    <a href={project.demo} target='_blank' rel='noopener noreferrer' className={linkClass}>
                      <FiExternalLink aria-hidden='true' /> Live demo
                    </a>
                  )}
                </div>
              )}
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects
