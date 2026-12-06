import getFileData from './src/parsers.js';

const genDiff = (filepath1, filepath2) => {
  const data1 = getFileData(filepath1);
  const data2 = getFileData(filepath2);

  // Пока просто возвращаем строку с данными — сравнение будет позже
  return `Data 1: ${JSON.stringify(data1)}\nData 2: ${JSON.stringify(data2)}`;
};

export default genDiff;