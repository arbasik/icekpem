import { useId, type ReactNode, type CSSProperties } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import './pink-cloud-segmented.css'
export default function PinkCloudSegmented({ value, options, onChange, label, className = '' }: { value: string; options: { id: string; label: ReactNode }[]; onChange: (value: string) => void; label: string; className?: string }) {
 const id=useId(),reduced=useReducedMotion()
 return <div role="tablist" aria-label={label} className={'pc-segmented '+className} style={{'--pc-columns':options.length} as CSSProperties}>{options.map(option=><motion.button whileTap={reduced?undefined:{scale:.97}} transition={reduced?{duration:0}:{type:'spring',stiffness:170,damping:24}} type="button" role="tab" aria-selected={value===option.id} className={value===option.id?'on':''} key={option.id} onClick={()=>onChange(option.id)}>
  {value===option.id&&<motion.span className="pc-segmented-pill" layoutId={'pc-segmented-'+id} transition={reduced?{duration:0}:{type:'spring',stiffness:420,damping:34}}/>}<span className="pc-segmented-label">{option.label}</span>
 </motion.button>)}</div>
}
