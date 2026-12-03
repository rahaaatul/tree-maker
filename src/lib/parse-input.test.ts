import { FileStructure } from './FileStructure';
import { mockInput } from './mock-input';
import { parseInput, splitInput } from './parse-input';

describe('parse-input', () => {
  it('parses plain text input into a FileStructure object', () => {
    const actual = parseInput(mockInput);

    const root: FileStructure = {
      name: '.',
      children: [],
      indentCount: -1,
      parent: null,
    };

    const useIndentation: FileStructure = {
      name: 'Use indentation',
      children: [],
      indentCount: 0,
      parent: root,
    };
    root.children.push(useIndentation);

    const toIndicate: FileStructure = {
      name: 'to indicate',
      children: [],
      indentCount: 2,
      parent: useIndentation,
    };
    useIndentation.children.push(toIndicate);

    ['file', 'and', 'folder', 'nesting.'].forEach((name) => {
      toIndicate.children.push({
        name,
        children: [],
        indentCount: 4,
        parent: toIndicate,
      });
    });

    const youCanEven: FileStructure = {
      name: 'You can even',
      children: [],
      indentCount: 2,
      parent: useIndentation,
    };
    useIndentation.children.push(youCanEven);

    const use: FileStructure = {
      name: 'use',
      children: [],
      indentCount: 4,
      parent: youCanEven,
    };
    youCanEven.children.push(use);

    ['markdown', 'bullets!'].forEach((name) => {
      use.children.push({
        name,
        children: [],
        indentCount: 6,
        parent: use,
      });
    });

    const orASlash: FileStructure = {
      name: 'or a slash',
      children: [],
      indentCount: 2,
      parent: useIndentation,
    };
    useIndentation.children.push(orASlash);

    const toIndicate2: FileStructure = {
      name: 'to indicate',
      children: [],
      indentCount: 4,
      parent: orASlash,
    };
    orASlash.children.push(toIndicate2);

    toIndicate2.children.push({
      name: 'a folder/',
      children: [],
      indentCount: 6,
      parent: toIndicate2,
    });

    expect(actual).toEqual(root);
  });
});

describe('splitInput', () => {
  it('splits plain text into an array of File Structure objects', () => {
    const actual = splitInput(mockInput);

    const expected = [
      { name: 'Use indentation', children: [], indentCount: 0, parent: null },
      { name: 'to indicate', children: [], indentCount: 2, parent: null },
      { name: 'file', children: [], indentCount: 4, parent: null },
      { name: 'and', children: [], indentCount: 4, parent: null },
      { name: 'folder', children: [], indentCount: 4, parent: null },
      { name: 'nesting.', children: [], indentCount: 4, parent: null },
      { name: 'You can even', children: [], indentCount: 2, parent: null },
      { name: 'use', children: [], indentCount: 4, parent: null },
      { name: 'markdown', children: [], indentCount: 6, parent: null },
      { name: 'bullets!', children: [], indentCount: 6, parent: null },
      { name: 'or a slash', children: [], indentCount: 2, parent: null },
      { name: 'to indicate', children: [], indentCount: 4, parent: null },
      { name: 'a folder/', children: [], indentCount: 6, parent: null },
    ];

    expect(actual).toEqual(expected);
  });
});
