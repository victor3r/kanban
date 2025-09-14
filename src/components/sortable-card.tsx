import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { ActionIcon, Card, Group, lighten, TextInput } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { IconEdit, IconGripVertical } from "@tabler/icons-react";
import { useKanban } from "@/hooks/useKanban";
import type { TaskType } from "@/types";
import { columnColors } from "@/utils";
import EditModal from "./edit-modal";

export default function SortableCard({
  column,
  title,
  description,
  id,
}: {
  column: TaskType;
  title: string;
  description: string;
  id: string;
}) {
  const { handleSetTitle } = useKanban();

  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id });

  const [opened, { open, close }] = useDisclosure(false);

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <>
      <EditModal
        opened={opened}
        close={close}
        title={title}
        description={description}
        column={column}
        id={id}
      />
      <Card
        ref={setNodeRef}
        style={{ ...style, marginBottom: 10 }}
        radius="lg"
        bg={lighten(columnColors[column as TaskType], 0.05)}
      >
        <TextInput
          className="group"
          value={title}
          variant="unstyled"
          placeholder="Nova tarefa"
          onChange={event =>
            handleSetTitle(column as TaskType, id, event.currentTarget.value)
          }
          rightSection={
            <Group>
              <ActionIcon
                className="opacity-0 group-hover:opacity-100 transition-opacity"
                size="sm"
                color="gray"
                onClick={open}
              >
                <IconEdit
                  size={16}
                  className="opacity-80 hover:opacity-60 transition-opacity"
                  aria-label="Editar tarefa"
                />
              </ActionIcon>
              <ActionIcon
                className="opacity-0 group-hover:opacity-100 transition-opacity"
                size="sm"
                color="gray"
                style={{ cursor: "grab" }}
                {...attributes}
                {...listeners}
              >
                <IconGripVertical aria-label="Ordenar tarefa" />
              </ActionIcon>
            </Group>
          }
          rightSectionWidth={70}
        />
      </Card>
    </>
  );
}
