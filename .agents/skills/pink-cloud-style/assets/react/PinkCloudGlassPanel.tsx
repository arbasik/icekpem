import { type ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import './pink-cloud-glass.css'

/** Layered gradients and a moving glint simulate glass without sampling the page behind it. */
export default function PinkCloudGlassPanel({ children, tone = 'sage', className = '', onClick, selected, label }: {
  children: ReactNode; tone?: 'sage' | 'mauve' | 'mint' | 'violet'; className?: string;
  onClick?: () => void; selected?: boolean; label?: string
}) {
  const reduced = useReducedMotion()
  const content = <><span className="pc-frost-inner">{children}</span><span className="pc-frost-glint" aria-hidden/></>
  return <div className={'pc-frost-stage '+tone+' '+className}>
    {onClick ? <motion.button type="button" className="pc-frost-panel" aria-label={label} aria-pressed={selected}
      onClick={onClick} whileTap={reduced ? undefined : {scale:.97}}
      transition={reduced ? {duration:0} : {type:'spring',stiffness:170,damping:24}}>{content}</motion.button>
      : <div className="pc-frost-panel">{content}</div>}
  </div>
}
