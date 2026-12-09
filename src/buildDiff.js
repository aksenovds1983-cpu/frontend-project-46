// Строит дерево различий для плоских объектов
const buildDiff = (data1, data2) => {
  // Получаем все уникальные ключи из обоих объектов и сортируем
  const keys = [...new Set([...Object.keys(data1), ...Object.keys(data2)])].sort();

  // Проходим по каждому ключу и определяем тип изменения
  return keys.map((key) => {
    const hasKey1 = Object.prototype.hasOwnProperty.call(data1, key);
    const hasKey2 = Object.prototype.hasOwnProperty.call(data2, key);

    if (!hasKey2) {
      // Ключ есть только в первом объекте — удалён
      return { type: 'removed', key, value: data1[key] };
    }
    if (!hasKey1) {
      // Ключ есть только во втором объекте — добавлен
      return { type: 'added', key, value: data2[key] };
    }
    if (data1[key] !== data2[key]) {
      // Ключ есть в обоих, но значения разные — изменён
      return {
        type: 'changed', key, oldValue: data1[key], newValue: data2[key],
      };
    }
    // Ключ есть в обоих, значения одинаковые — без изменений
    return { type: 'unchanged', key, value: data1[key] };
  });
};

export default buildDiff;
