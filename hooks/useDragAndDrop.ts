
import React, { useState, useCallback } from 'react';

interface DragAndDropHook<T> {
  onDrop: (draggedItemId: string, dropZoneId: T) => void;
}

export function useDragAndDrop<T>({ onDrop }: DragAndDropHook<T>) {
  const [draggedItemId, setDraggedItemId] = useState<string | null>(null);
  const [dragOverZoneId, setDragOverZoneId] = useState<T | null>(null);

  const handleDragStart = useCallback((e: React.DragEvent<HTMLDivElement>, itemId: string) => {
    e.dataTransfer.setData('taskId', itemId);
    e.dataTransfer.effectAllowed = 'move';
    setDraggedItemId(itemId);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>, zoneId: T) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setDragOverZoneId(zoneId);
  }, []);

  const handleDragLeave = useCallback(() => {
    setDragOverZoneId(null);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>, zoneId: T) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData('taskId');
    if (taskId) {
      onDrop(taskId, zoneId);
    }
    setDraggedItemId(null);
    setDragOverZoneId(null);
  }, [onDrop]);

  const isDraggingOver = useCallback((zoneId: T) => {
    return dragOverZoneId === zoneId;
  }, [dragOverZoneId]);

  return {
    draggedItemId,
    isDraggingOver,
    handleDragStart,
    handleDragOver,
    handleDragLeave,
    handleDrop,
  };
}
