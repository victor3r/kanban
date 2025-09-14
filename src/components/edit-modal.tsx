import {
  Button,
  Divider,
  Modal,
  Stack,
  Textarea,
  TextInput,
} from '@mantine/core';
import {
  IconArrowBarDown,
  IconArrowBarUp,
  IconTrash,
} from '@tabler/icons-react';
import { v4 } from 'uuid';
import { useKanban } from '@/hooks/useKanban';
import type { ColumnType, TaskType } from '@/types';
import { exportToJSON, importJSON } from '@/utils';

export default function EditModal({
  close,
  opened,
  column,
  id,
  title,
  description,
}: {
  opened: boolean;
  close: () => void;
  column: TaskType;
  id: string;
  title: string;
  description: string;
}) {
  const {
    handleSetTitle,
    handleSetDescription,
    handleDeleteTask,
    columns,
    setColumns,
  } = useKanban();

  return (
    <Modal
      opened={opened}
      onClose={close}
      size="xl"
      styles={{ content: { height: '50vh' } }}
    >
      <TextInput
        variant="unstyled"
        value={title}
        placeholder="Nova tarefa"
        size="xl"
        onChange={event =>
          handleSetTitle(column, id, event.currentTarget.value)
        }
      />

      <Divider className="mb-5" />

      <Textarea
        value={description}
        placeholder="Descrição da tarefa"
        size="xl"
        variant="unstyled"
        autosize
        maxRows={9}
        minRows={9}
        onChange={event =>
          handleSetDescription(column, id, event.currentTarget.value)
        }
      />

      <div className="flex mt-5">
        <div className="flex-1" />
        <Stack>
          <Button
            variant="outline"
            color="gray"
            leftSection={<IconArrowBarDown />}
            aria-label="Importar tarefa"
            onClick={() => {
              importJSON(({ title, description }: ColumnType) => {
                setColumns(prev => {
                  const newColumns = { ...prev };

                  const index = newColumns[column].findIndex(
                    task => task.id === id,
                  );

                  newColumns[column][index] = {
                    id: v4(),
                    title,
                    description,
                  };

                  return newColumns;
                });
              });
            }}
          >
            Importar JSON
          </Button>
          <Button
            variant="outline"
            color="gray"
            leftSection={<IconArrowBarUp />}
            aria-label="Exportar tarefa"
            onClick={() => {
              const task = columns[column].find(task => task.id === id);

              exportToJSON(task, `${task?.title || 'tarefa'}.json`);
            }}
          >
            Exportar JSON
          </Button>
          <Button
            variant="light"
            color="red"
            leftSection={<IconTrash />}
            aria-label="Excluir tarefa"
            onClick={() => {
              handleDeleteTask(column, id);

              close();
            }}
          >
            Excluir
          </Button>
        </Stack>
      </div>
    </Modal>
  );
}
