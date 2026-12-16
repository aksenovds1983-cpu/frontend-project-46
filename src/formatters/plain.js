const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);

const formatValue = (value) => {
  if (isObject(value)) {
    return '[complex value]';
  }
  if (typeof value === 'string') {
    return `'${value}'`;
  }
  return String(value);
};

const plain = (diff, parent = '') => {
  const lines = diff.flatMap((node) => {
    const path = parent ? `${parent}.${node.key}` : node.key;

    switch (node.type) {
      case 'removed':
        return `Property '${path}' was removed`;
      case 'added':
        return `Property '${path}' was added with value: ${formatValue(node.value)}`;
      case 'changed':
        return `Property '${path}' was updated. From ${formatValue(node.oldValue)} to ${formatValue(node.newValue)}`;
      case 'nested':
        return plain(node.children, path);
      case 'unchanged':
        return [];
      default:
        return [];
    }
  });

  return lines.join('\n');
};

export default plain;
