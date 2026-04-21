'use client'

import { useState, useCallback } from 'react'
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
  closestCenter,
} from '@dnd-kit/core'
import {
  SortableContext,
  horizontalListSortingStrategy,
  arrayMove,
} from '@dnd-kit/sortable'
import {
  MapIcon,
  MusicalNoteIcon,
  ChatBubbleBottomCenterIcon,
} from '@heroicons/react/24/outline'
import SortablePanel from './SortablePanel'
import SidebarIcon from './SidebarIcon'

export type PanelId = 'map' | 'music' | 'chat'

export interface Panel {
  id: PanelId
  label: string
  icon: React.ReactNode
  visible: boolean
}

const ICON_SIZE = 'h-6 w-6'

const DEFAULT_PANELS: Panel[] = [
  {
    id: 'map',
    label: 'Map',
    icon: <MapIcon className={ICON_SIZE} />,
    visible: true,
  },
  {
    id: 'music',
    label: 'Music',
    icon: <MusicalNoteIcon className={ICON_SIZE} />,
    visible: true,
  },
  {
    id: 'chat',
    label: 'Chat',
    icon: <ChatBubbleBottomCenterIcon className={ICON_SIZE} />,
    visible: true,
  },
]

export default function PanelLayout() {
  const [panels, setPanels] = useState<Panel[]>(DEFAULT_PANELS)
  const [activeId, setActiveId] = useState<PanelId | null>(null)

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    })
  )

  const visiblePanels = panels.filter((p) => p.visible)

  const handleClose = useCallback((id: PanelId) => {
    setPanels((prev) =>
      prev.map((p) => (p.id === id ? { ...p, visible: false } : p))
    )
  }, [])

  const handleToggle = useCallback((id: PanelId) => {
    setPanels((prev) =>
      prev.map((p) => (p.id === id ? { ...p, visible: !p.visible } : p))
    )
  }, [])

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as PanelId)
  }

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event
    setActiveId(null)

    if (!over || active.id === over.id) return

    setPanels((prev) => {
      const oldIndex = prev.findIndex((p) => p.id === active.id)
      const newIndex = prev.findIndex((p) => p.id === over.id)
      return arrayMove(prev, oldIndex, newIndex)
    })
  }

  const activePanel = panels.find((p) => p.id === activeId)

  return (
    <div className="flex h-full w-full overflow-hidden bg-white">
      {/* Sidebar */}
      <div className="flex flex-col items-center w-16 border-r border-gray-200 py-3 gap-1 flex-shrink-0 bg-white z-10">
        {panels.map((panel) => (
          <SidebarIcon
            key={panel.id}
            panel={panel}
            onToggle={handleToggle}
          />
        ))}
      </div>

      {/* Panel area */}
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={panels.map((p) => p.id)}
          strategy={horizontalListSortingStrategy}
        >
          <div className="flex flex-1 overflow-x-auto overflow-y-hidden">
            {panels.map((panel) =>
              panel.visible ? (
                <SortablePanel
                  key={panel.id}
                  panel={panel}
                  onClose={handleClose}
                  isBeingDragged={activeId === panel.id}
                />
              ) : null
            )}
          </div>
        </SortableContext>

        <DragOverlay>
          {activePanel && activePanel.visible ? (
            <div className="h-full min-w-[320px] bg-white border border-gray-200 shadow-2xl opacity-95 flex flex-col">
              <div className="flex items-center justify-between px-4 py-2 border-b border-gray-200 bg-gray-50 cursor-grabbing select-none">
                <span className="text-sm font-medium text-gray-700">
                  {activePanel.label}
                </span>
                <div className="h-5 w-5" />
              </div>
              <div className="flex-1" />
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>
    </div>
  )
}
