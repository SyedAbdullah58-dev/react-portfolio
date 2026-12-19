import { RiReactjsLine } from 'react-icons/ri'
import { FaJsSquare, FaJava } from 'react-icons/fa'
import { DiMsqlServer } from 'react-icons/di'
import { SiFirebase, SiFlutter, SiDotnet, SiVuedotjs, SiRabbitmq, SiQuarkus, SiAnthropic } from 'react-icons/si'
import { TbBrandCSharp, TbTopologyStar3 } from 'react-icons/tb'
import { motion } from 'framer-motion'

const TECHNOLOGIES = [
  { name: 'C#', icon: TbBrandCSharp, color: 'text-purple-400', duration: 2 },
  { name: '.NET Core', icon: SiDotnet, color: 'text-purple-600', duration: 3 },
  { name: 'Java', icon: FaJava, color: 'text-orange-400', duration: 4 },
  { name: 'Quarkus', icon: SiQuarkus, color: 'text-blue-500', duration: 3 },
  { name: 'SQL Server', icon: DiMsqlServer, color: 'text-red-500', duration: 5 },
  { name: 'RabbitMQ', icon: SiRabbitmq, color: 'text-orange-500', duration: 4 },
  { name: 'JavaScript', icon: FaJsSquare, color: 'text-yellow-400', duration: 5 },
  { name: 'Vue.js', icon: SiVuedotjs, color: 'text-green-500', duration: 2 },
  { name: 'React', icon: RiReactjsLine, color: 'text-cyan-400', duration: 3 },
  { name: 'Flutter', icon: SiFlutter, color: 'text-sky-400', duration: 3 },
  { name: 'Firebase', icon: SiFirebase, color: 'text-yellow-400', duration: 2 },
  { name: 'Claude AI', icon: SiAnthropic, color: 'text-orange-300', duration: 4 },
  { name: 'n8n', icon: TbTopologyStar3, color: 'text-pink-500', duration: 3 },
]

const iconVariants = (duration) => ({
  initial: { y: -10 },
  animate: {
    y: [10, -10],
    transition: { duration, ease: 'linear', repeat: Infinity, repeatType: 'reverse' },
  },
})

const Technologies = () => {
  return (
    <section id='skills' className='scroll-mt-8 border-b border-neutral-800 pb-24'>
      <motion.h2
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -100 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className='my-20 text-center text-4xl'
      >
        Technologies
      </motion.h2>
      <motion.ul
        whileInView={{ opacity: 1, x: 0 }}
        initial={{ opacity: 0, x: -100 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className='flex flex-wrap items-center justify-center gap-6'
      >
        {TECHNOLOGIES.map(({ name, icon: Icon, color, duration }) => (
          <li key={name} className='flex flex-col items-center gap-2'>
            <motion.div
              variants={iconVariants(duration)}
              initial='initial'
              animate='animate'
              className='rounded-2xl border-4 border-neutral-800 p-4'
              title={name}
            >
              <Icon className={`text-7xl ${color}`} aria-hidden='true' />
            </motion.div>
            <span className='text-sm text-neutral-400'>{name}</span>
          </li>
        ))}
      </motion.ul>
    </section>
  )
}

export default Technologies
