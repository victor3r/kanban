import {
  createContext,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
  useEffect,
  useState,
} from 'react';
import { v4 } from 'uuid';
import type { ColumnType, TaskType } from '@/types';

type StateColumnsType = {
  todo: ColumnType[];
  doing: ColumnType[];
  done: ColumnType[];
};

type KanbanContextType = {
  columns: StateColumnsType;
  setColumns: Dispatch<SetStateAction<StateColumnsType>>;
  handleSetTitle: (column: TaskType, id: string, title: string) => void;
  handleSetDescription: (
    column: TaskType,
    id: string,
    description: string,
  ) => void;
  handleDeleteTask: (column: TaskType, id: string) => void;
};

export const KanbanContext = createContext<KanbanContextType>({
  columns: {
    todo: [{ id: v4(), title: '', description: '' }],
    doing: [{ id: v4(), title: '', description: '' }],
    done: [{ id: v4(), title: '', description: '' }],
  },
  setColumns: () => {},
  handleSetTitle: () => {},
  handleSetDescription: () => {},
  handleDeleteTask: () => {},
});

const STORAGE_KEY = 'kanban-columns';

export function KanbanProvider({ children }: { children: ReactNode }) {
  const [columns, setColumns] = useState<StateColumnsType>(() => {
    let storedColumns = null;

    if (typeof window !== 'undefined') {
      storedColumns = localStorage.getItem(STORAGE_KEY);
    }

    return storedColumns
      ? JSON.parse(storedColumns)
      : {
          todo: [{ id: v4(), title: '', description: '' }],
          doing: [{ id: v4(), title: '', description: '' }],
          done: [{ id: v4(), title: '', description: '' }],
        };
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(columns));
  }, [columns]);

  const handleSetTitle = (column: TaskType, id: string, title: string) => {
    const columnToModify = columns[column];

    const foundIndex = columnToModify.findIndex(item => item.id === id);

    columnToModify.splice(foundIndex, 1, {
      ...columnToModify[foundIndex],
      title,
    });

    setColumns(prev => ({
      ...prev,
      [column]: [...columnToModify],
    }));
  };

  const handleSetDescription = (
    column: TaskType,
    id: string,
    description: string,
  ) => {
    const columnToModify = columns[column];

    const foundIndex = columnToModify.findIndex(item => item.id === id);

    columnToModify.splice(foundIndex, 1, {
      ...columnToModify[foundIndex],
      description,
    });

    setColumns(prev => ({
      ...prev,
      [column]: [...columnToModify],
    }));
  };

  const handleDeleteTask = (column: TaskType, id: string) => {
    const columnToModify = columns[column];

    const filtered = columnToModify.filter(item => item.id !== id);

    setColumns(prev => ({
      ...prev,
      [column]: [...filtered],
    }));
  };

  const value = {
    columns,
    setColumns,
    handleSetTitle,
    handleSetDescription,
    handleDeleteTask,
  };

  return (
    <KanbanContext.Provider value={value}>{children}</KanbanContext.Provider>
  );
}
