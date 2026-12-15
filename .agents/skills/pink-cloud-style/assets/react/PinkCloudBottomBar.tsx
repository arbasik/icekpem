import { Fragment, type RefObject } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Plus, type LucideIcon } from 'lucide-react'
import './pink-cloud-bottom-bar.css'

export interface PinkCloudTab {
  id: string
  label: string
  icon: LucideIcon
  onPress: () => void
  expanded?: boolean
  controls?: string
  triggerRef?: RefObject<HTMLButtonElement>
  isMenu?: boolean
}
interface Props {
  tabs: [PinkCloudTab, PinkCloudTab, PinkCloudTab, PinkCloudTab]
  activeId: string
  onAdd: () => void
  addExpanded?: boolean
  className?: string
  label?: string
}
const spring = { type: 'spring', stiffness: 420, damping: 34 } as const
export default function PinkCloudBottomBar({ tabs, activeId, onAdd, addExpanded, className = '', label = 'Нижняя навигация' }: Props) {
  const reduced = useReducedMotion()
  const transition = reduced ? { duration: 0 } : spring
  const index = Math.max(0, tabs.findIndex(tab => tab.id === activeId))
  const slot = index > 1 ? index + 1 : index
  return <div className={'pc-bottom-anchor ' + className}>
    <motion.nav className="pc-bottom-bar" aria-label={label}
      initial={reduced ? false : { y: 100, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={transition}>
      <motion.span className="pc-bottom-indicator" aria-hidden="true" initial={false}
        animate={{ x: slot * 100 + '%' }} transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 500, damping: 32 }}>
        <span className="pc-bottom-bubble" />
      </motion.span>
      {tabs.map((tab, i) => <Fragment key={tab.id}>
        {i === 2 && <motion.button type="button" className="pc-bottom-add" aria-label="Добавить" aria-haspopup="dialog" aria-expanded={addExpanded}
          whileTap={reduced ? undefined : { scale: 0.88, rotate: 90 }} transition={transition} onClick={onAdd}>
          <span className="pc-bottom-add-inner"><Plus size={24} strokeWidth={1.8} aria-hidden /></span>
        </motion.button>}
        <motion.button ref={tab.triggerRef} type="button" className={'pc-bottom-tab' + (activeId === tab.id ? ' is-active' : '')}
          aria-label={tab.isMenu ? 'Все разделы' : tab.label} aria-current={!tab.isMenu && activeId === tab.id ? 'page' : undefined}
          aria-haspopup={tab.isMenu ? 'dialog' : undefined} aria-expanded={tab.expanded} aria-controls={tab.controls}
          whileTap={reduced ? undefined : { scale: 0.95 }} onClick={tab.onPress}>
          <motion.span className="pc-bottom-icon" animate={{ y: activeId === tab.id ? -14 : 0, scale: activeId === tab.id ? 1.05 : 1 }} transition={transition}>
            <tab.icon size={24} strokeWidth={1.5} aria-hidden />
          </motion.span>
          <motion.span className="pc-bottom-label" animate={{ y: activeId === tab.id ? 6 : 0, opacity: activeId === tab.id ? 1 : 0.55 }} transition={transition}>{tab.label}</motion.span>
        </motion.button>
      </Fragment>)}
    </motion.nav>
  </div>
}
