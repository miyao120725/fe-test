'use client'

import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { XMarkIcon } from '@heroicons/react/24/outline'
import type { Panel, PanelId } from './PanelLayout'

interface SortablePanelProps {
  panel: Panel
  onClose: (id: PanelId) => void
  isBeingDragged: boolean
}

export default function SortablePanel({
  panel,
  onClose,
  isBeingDragged,
}: SortablePanelProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: panel.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`
        flex flex-col flex-shrink-0 min-w-[280px] flex-1 border-r border-gray-200 bg-white
        ${isDragging ? 'opacity-30 z-0' : 'opacity-100'}
        transition-opacity duration-200
      `}
    >
      {/* Panel header - drag handle */}
      <div
        className={`
          flex items-center justify-between px-4 py-2 border-b border-gray-200
          bg-white select-none
          ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}
          hover:bg-gray-50 transition-colors duration-150
        `}
        {...attributes}
        {...listeners}
      >
        <span className="text-sm font-medium text-gray-700 tracking-wide">
          {panel.label}
        </span>
        <button
          onPointerDown={(e) => e.stopPropagation()}
          onClick={() => onClose(panel.id)}
          className="p-0.5 rounded hover:bg-gray-200 transition-colors duration-150 text-gray-500 hover:text-gray-800"
          aria-label={`Close ${panel.label}`}
        >
          <XMarkIcon className="h-4 w-4" />
        </button>
      </div>

      {/* Panel content */}
      <div className="flex-1 overflow-auto" />
    </div>
  )
}
