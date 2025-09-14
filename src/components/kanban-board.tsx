import type {
  DragEndEvent,
  DragOverEvent,
  DragStartEvent,
  UniqueIdentifier,
} from '@dnd-kit/core';
import {
  closestCenter,
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  arrayMove,
  rectSortingStrategy,
  SortableContext,
} from '@dnd-kit/sortable';
import {
  Badge,
  Button,
  Card,
  Flex,
  Group,
  lighten,
  Paper,
  Text,
} from '@mantine/core';
import { IconPlus } from '@tabler/icons-react';
import { useEffect, useState } from 'react';
import { v4 } from 'uuid';
import { useKanban } from '@/hooks/useKanban';
import type { TaskType } from '@/types';
import { buttonColors, columnColors, columnText, counterColors } from '@/utils';
import SortableCard from './sortable-card';

export default function KanbanBoard() {
  const { columns, setColumns } = useKanban();
  const [activeColumn, setActiveColumn] = useState('');
  const [activeTitle, setActiveTitle] = useState('');

  const [activeId, setActiveId] = useState<UniqueIdentifier | null>(null);

  const sensors = useSensors(useSensor(PointerSensor));

  const findColumn = (id: string) =>
    Object.keys(columns).find((key: string) =>
      columns[key as TaskType].find(task => task.id === id),
    );

  const findTitle = (id: string) =>
    Object.keys(columns).reduce((_, cur) => {
      const task = columns[cur as TaskType].find(task => task.id === id);
      if (task) return task.title;
      return '';
    }, '');

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id);
  };

  const handleAddTask = (column: TaskType) => {
    const oldColumn = columns[column];

    setColumns(prev => ({
      ...prev,
      [column]: [...oldColumn, { id: v4(), title: '' }],
    }));
  };

  // biome-ignore lint/correctness/useExhaustiveDependencies: dev
  useEffect(() => {
    if (activeId) {
      const column = findColumn(activeId.toString());
      const title = findTitle(activeId.toString());

      if (column) setActiveColumn(column);
      if (title) setActiveTitle(title);
    }
  }, [activeId]);

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event;

    if (!over) return;

    const activeContainer = findColumn(active.id.toString());
    const overContainer = findColumn(over.id.toString());

    if (!activeContainer || !overContainer) return;

    if (activeContainer !== overContainer) {
      setColumns(prev => {
        const activeItems = [...prev[activeContainer as TaskType]];

        const overItems = [...prev[overContainer as TaskType]];

        const foundIndex = activeItems.findIndex(item => item.id === active.id);

        const overItem = activeItems[foundIndex];

        activeItems.splice(foundIndex, 1);

        overItems.splice(0, 0, overItem);

        return {
          ...prev,
          [activeContainer]: activeItems,
          [overContainer]: overItems,
        };
      });
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over) return;

    const activeContainer = findColumn(active.id.toString());
    const overContainer = findColumn(over.id.toString());

    if (!activeContainer || !overContainer) return;

    if (activeContainer === overContainer) {
      const items = [...columns[activeContainer as TaskType]];

      const oldIndex = items.findIndex(item => item.id === active.id);
      const newIndex = items.findIndex(item => item.id === over.id);

      setColumns(prev => ({
        ...prev,
        [activeContainer]: arrayMove(items, oldIndex, newIndex),
      }));
    }

    setActiveId(null);
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <Flex
        align={{ md: 'flex-start' }}
        direction={{ base: 'column', md: 'row' }}
        gap={15}
      >
        {Object.keys(columns).map(col => (
          <Paper
            key={col}
            shadow="xs"
            p="md"
            radius="lg"
            bg={columnColors[col as TaskType]}
          >
            <Group align="center" mb="md">
              <Badge color={buttonColors[col as TaskType]}>
                {columnText[col as TaskType]}
              </Badge>

              <span className={counterColors[col as TaskType]}>
                {columns[col as TaskType].length}
              </span>
            </Group>
            <SortableContext
              items={columns[col as TaskType]}
              strategy={rectSortingStrategy}
            >
              {columns[col as TaskType].map(({ id, title, description }) => (
                <SortableCard
                  key={id}
                  column={col as TaskType}
                  title={title}
                  description={description || ''}
                  id={id}
                />
              ))}
            </SortableContext>
            <Button
              variant="outline"
              leftSection={<IconPlus size={14} />}
              fullWidth
              radius="md"
              color={buttonColors[col as TaskType]}
              onClick={() => handleAddTask(col as TaskType)}
              aria-label="Adicionar nova tarefa"
            >
              Nova tarefa
            </Button>
          </Paper>
        ))}
      </Flex>

      <DragOverlay>
        {activeId && activeColumn ? (
          <Card
            radius="lg"
            bg={lighten(columnColors[activeColumn as TaskType], 0.05)}
            opacity={0.6}
          >
            <Text>{activeTitle}</Text>
          </Card>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
