export const columnColors = {
  todo: '#202020',
  doing: '#1A2027',
  done: '#1B211D',
};

export const counterColors = {
  todo: 'text-gray-400',
  doing: 'text-blue-400',
  done: 'text-green-400',
};

export const columnText = {
  todo: 'A Fazer',
  doing: 'Em Progresso',
  done: 'Concluído',
};

export const buttonColors = {
  todo: 'gray',
  doing: 'blue',
  done: 'green',
};

export function exportToJSON(data: any, filename = 'data.json') {
  const jsonString = JSON.stringify(data, null, 2);

  const blob = new Blob([jsonString], { type: 'application/json' });

  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');

  link.href = url;
  link.download = filename;
  link.click();

  URL.revokeObjectURL(url);
}

export function importJSON(onData: (data: any) => void) {
  const input = document.createElement('input');

  input.type = 'file';
  input.accept = 'application/json';

  input.onchange = async (event: Event) => {
    const target = event.target as HTMLInputElement;

    const file = target.files?.[0];

    if (!file) return;

    const text = await file.text();

    try {
      const json = JSON.parse(text);

      onData(json);
    } catch (err) {
      console.error('Invalid JSON file', err);
    }
  };

  input.click();
}
