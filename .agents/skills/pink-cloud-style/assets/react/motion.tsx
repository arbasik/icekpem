import './pink-cloud-life.css'
import { motion, useReducedMotion } from 'framer-motion'
export const spring = { type: 'spring', stiffness: 420, damping: 34 } as const
export function ProgressRing({ value, label, size = 100 }: { value: number; label?: string; size?: number }) {
 const reduced = useReducedMotion(), r=size/2-9, circumference=2*Math.PI*r, bounded=Math.max(0,Math.min(1,value))
 return <div className="pc-ring" style={{width:size,height:size}}><svg width={size} height={size} viewBox={'0 0 '+size+' '+size} style={{transform:'rotate(126deg)'}} aria-hidden>
  <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#bdbdbd" strokeWidth={10} strokeDasharray={circumference*.8+' '+circumference}/>
  <motion.circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#5c5c5c" strokeWidth={10} initial={reduced?false:{strokeDasharray:'0 '+circumference}} animate={{strokeDasharray:circumference*.8*bounded+' '+circumference}} transition={reduced?{duration:0}:{duration:1.1,ease:[.2,.8,.2,1]}}/>
 </svg><div className="pc-ring-label">{label||Math.round(value*100)+'%'}</div></div>
}
