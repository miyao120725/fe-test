'use client'

import type { Panel, PanelId } from './PanelLayout'

interface SidebarIconProps {
  panel: Panel
  onToggle: (id: PanelId) => void
}

export default function SidebarIcon({ panel, onToggle }: SidebarIconProps) {
  return (
    <button
      onClick={() => onToggle(panel.id)}
      title={panel.label}
      className={`
        flex flex-col items-center gap-1 px-2 py-2 rounded-lg w-14
        transition-all duration-200 ease-in-out
        ${
          panel.visible
            ? 'text-gray-800 hover:bg-gray-100'
            : 'text-gray-300 hover:bg-gray-50 hover:text-gray-400'
        }
      `}
      aria-label={`${panel.visible ? 'Hide' : 'Show'} ${panel.label}`}
      aria-pressed={panel.visible}
    >
      <div
        className={`transition-opacity duration-200 ${
          panel.visible ? 'opacity-100' : 'opacity-40'
        }`}
      >
        {panel.icon}
      </div>
      <span
        className={`text-[10px] font-medium leading-none transition-opacity duration-200 ${
          panel.visible ? 'opacity-100' : 'opacity-40'
        }`}
      >
        {panel.label}
      </span>
    </button>
  )
}
