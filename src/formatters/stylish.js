// Форматирует дерево различий в стиле stylish
const stylish = (diff) => {
  const lines = diff.map((node) => {
    switch (node.type) {
      case 'removed':
        return `  - ${node.key}: ${node.value}`;
      case 'added':
        return `  + ${node.key}: ${node.value}`;
      case 'changed':
        return `  - ${node.key}: ${node.oldValue}\n  + ${node.key}: ${node.newValue}`;
      case 'unchanged':
        return `    ${node.key}: ${node.value}`;
      default:
        return '';
    }
  });

  return `{\n${lines.join('\n')}\n}`;
};

export default stylish;
