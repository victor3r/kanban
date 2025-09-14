'use client';

import { Text } from '@mantine/core';
import KanbanBoard from '@/components/kanban-board';
import { KanbanProvider } from '@/contexts/kanban-context';

export default function Home() {
  return (
    <KanbanProvider>
      <div className="p-4">
        <Text
          component="h1"
          size="xl"
          fw={700}
          ta={{ base: 'center', md: 'left' }}
        >
          Gerenciador de tarefas
        </Text>
        <Text size="lg" mb={8} ta={{ base: 'center', md: 'left' }}>
          Mantenha-se organizado com as tarefas, do seu jeito.
        </Text>

        <KanbanBoard />
      </div>
    </KanbanProvider>
  );
}
