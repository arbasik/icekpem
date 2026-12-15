import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import './pink-cloud-life.css'
export interface LifeSegment { id: string; label: string; value: string; detail: string; tint: string }
export default function PinkCloudLifeStrip({ label, segments, total, totalLabel }: { label: string; segments: LifeSegment[]; total: string; totalLabel: string }) {
  const [selected, setSelected] = useState<string | null>(null)
  const reduced = useReducedMotion()
  const transition = reduced ? { duration: 0 } : { type: 'spring', stiffness: 170, damping: 24 } as const
  const chosen = segments.find(s => s.id === selected)
  return <div className="pc-life">
    <div className="pc-life-strip">
      <div className="pc-life-base"><span>{label}</span><i className="pc-life-line"/><span className="pc-life-under" aria-hidden>{segments.map(segment => <i key={segment.id}>{segment.value}</i>)}<i>{total}</i></span></div>
      <div className="pc-life-tiles">{segments.map((segment, i) => <motion.button layout key={segment.id} type="button"
        className="pc-life-tile" style={{ background: segment.tint }} aria-pressed={selected === segment.id} aria-label={segment.label + ': ' + segment.value}
        initial={reduced ? false : { x: -40, opacity: 0 }} animate={{ x: 0, opacity: 1, flexGrow: selected === segment.id ? 2.4 : 1 }}
        transition={{ ...transition, delay: reduced || selected !== null ? 0 : i * 0.08 }}
        whileTap={reduced ? undefined : { scale: 0.97 }} onClick={() => setSelected(selected === segment.id ? null : segment.id)}>
        <b>{segment.value}</b><span>{segment.label}</span>
      </motion.button>)}<motion.div className="pc-life-total" initial={reduced ? false : { scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={transition}><b>{total}</b><small>{totalLabel}</small></motion.div><span className="pc-life-sheen" aria-hidden/></div>
    </div>
    <AnimatePresence initial={false}>{chosen && <motion.div key={chosen.id} className="pc-life-detail"
      initial={{ height: 0, opacity: 0, y: -6 }} animate={{ height: 'auto', opacity: 1, y: 0 }} exit={{ height: 0, opacity: 0, y: -6 }} transition={transition}>
      <div><b>{chosen.label}</b><p>{chosen.detail}</p></div>
    </motion.div>}</AnimatePresence>
  </div>
}
