export function formatDate(value?: string | null): string {
  if (!value) {
    return '';
  }

  const [year, month, day] = value.split('-');

  if (!year || !month || !day) {
    return value;
  }

  return `${day}/${month}/${year}`;
}

export function formatYesNo(value?: string | null): string {
  if (value === 'S') {
    return '✓ Sim';
  }

  if (value === 'N') {
    return '✗ Não';
  }

  return '';
}