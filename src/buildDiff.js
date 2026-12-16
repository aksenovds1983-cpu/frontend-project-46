const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);

const buildDiff = (data1, data2) => {
  const keys = [...new Set([...Object.keys(data1), ...Object.keys(data2)])].sort();

  return keys.map((key) => {
    const hasKey1 = Object.prototype.hasOwnProperty.call(data1, key);
    const hasKey2 = Object.prototype.hasOwnProperty.call(data2, key);
    const value1 = data1[key];
    const value2 = data2[key];

    if (!hasKey2) {
      return { type: 'removed', key, value: value1 };
    }
    if (!hasKey1) {
      return { type: 'added', key, value: value2 };
    }
    if (isObject(value1) && isObject(value2)) {
      return { type: 'nested', key, children: buildDiff(value1, value2) };
    }
    if (value1 !== value2) {
      return {
        type: 'changed', key, oldValue: value1, newValue: value2,
      };
    }
    return { type: 'unchanged', key, value: value1 };
  });
};

export default buildDiff;
