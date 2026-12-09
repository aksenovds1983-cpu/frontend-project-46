import getFileData from './src/parsers.js';
import buildDiff from './src/buildDiff.js';
import stylish from './src/formatters/stylish.js';

const genDiff = (filepath1, filepath2) => {
  const data1 = getFileData(filepath1);
  const data2 = getFileData(filepath2);

  const diff = buildDiff(data1, data2);
  return stylish(diff);
};

export default genDiff;
