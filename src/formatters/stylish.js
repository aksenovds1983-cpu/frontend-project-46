const indent = (depth, spacesCount = 4) => ' '.repeat(depth * spacesCount);

const stringify = (value, depth) => {
  if (!value || typeof value !== 'object') {
    return String(value);
  }
  const entries = Object.entries(value).map(([k, v]) => `${indent(depth + 1)}${k}: ${stringify(v, depth + 1)}`);
  return `{\n${entries.join('\n')}\n${indent(depth)}}`;
};

const stylish = (diff) => {
  const render = (nodes, depth) => nodes.map((node) => {
    const pad = indent(depth);
    switch (node.type) {
      case 'removed':
        return `${pad}  - ${node.key}: ${stringify(node.value, depth + 1)}`;
      case 'added':
        return `${pad}  + ${node.key}: ${stringify(node.value, depth + 1)}`;
      case 'changed':
        return `${pad}  - ${node.key}: ${stringify(node.oldValue, depth + 1)}\n${pad}  + ${node.key}: ${stringify(node.newValue, depth + 1)}`;
      case 'unchanged':
        return `${pad}    ${node.key}: ${stringify(node.value, depth + 1)}`;
      case 'nested':
        return `${pad}    ${node.key}: {\n${render(node.children, depth + 1)}\n${pad}    }`;
      default:
        return '';
    }
  }).join('\n');

  return `{\n${render(diff, 0)}\n}`;
};

export default stylish;
