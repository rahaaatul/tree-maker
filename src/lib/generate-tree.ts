import { RecursiveArray } from 'lodash';
import defaultsDeep from 'lodash.defaultsdeep';
import flattenDeep from 'lodash.flattendeep';
import last from 'lodash.last';
import { FileStructure } from './FileStructure';
import { LINE_STRINGS } from './line-strings';

/**
 * Represents all rendering options available
 * when calling `generateTree`
 */
interface GenerateTreeOptions {
  /**
   * Which set of characters to use when
   * rendering directory lines
   */
  charset?: 'ascii' | 'utf-8';

  /**
   * Whether or not to append trailing slashes
   * to directories. Items that already include a
   * trailing slash will not have another appended.
   */
  trailingDirSlash?: boolean;

  /**
   * Whether or not to print the full
   * path of the item
   */
  fullPath?: boolean;

  /**
   * Whether or not to render a dot as the root of the tree
   */
  rootDot?: boolean;

  /**
   * Whether or not to prefix each item with an emoji
   * (📂 for folders, 📝 for files)
   */
  emoji?: boolean;
  folderIcon?: string;
  fileIcon?: string;
}

/** The default options if no options are provided */
const defaultOptions: GenerateTreeOptions = {
  charset: 'utf-8',
  trailingDirSlash: false,
  fullPath: false,
  rootDot: true,
  emoji: false,
  folderIcon: '📂',
  fileIcon: '📝',
};

/**
 * Generates an ASCII tree diagram, given a FileStructure
 * @param structure The FileStructure object to convert into ASCII
 * @param options The rendering options
 */
export const generateTree = (
  structure: FileStructure,
  options?: GenerateTreeOptions,
): string =>
  flattenDeep([
    getAsciiLine(structure, defaultsDeep({}, options, defaultOptions)),
    structure.children.map((c) =>
      generateTree(c, options),
    ) as RecursiveArray<string>,
  ])
    // Remove null entries. Should only occur for the very first node
    // when `options.rootDot === false`
    .filter((line) => line != null)
    .join('\n');

/**
 * Returns a line of ASCII that represents
 * a single FileStructure object
 * @param structure The file to render
 * @param options The rendering options
 */
const getAsciiLine = (
  structure: FileStructure,
  options: GenerateTreeOptions,
): string | null => {
  const lines = LINE_STRINGS[options.charset as string];

  // Special case for the root element
  if (!structure.parent) {
    return options.rootDot ? structure.name : null;
  }

  const chunks = [
    isLastChild(structure) ? lines.LAST_CHILD : lines.CHILD,
    getName(structure, options),
  ];

  let current = structure.parent;
  while (current && current.parent) {
    chunks.unshift(isLastChild(current) ? lines.EMPTY : lines.DIRECTORY);
    current = current.parent;
  }

  // Join all the chunks together to create the final line.
  // If we're not rendering the root `.`, chop off the first 4 characters.
  return chunks.join('').substring(options.rootDot ? 0 : lines.CHILD.length);
};

/**
 * Returns the name of a file or folder according to the
 * rules specified by the rendering rules
 * @param structure The file or folder to get the name of
 * @param options The rendering options
 */
const getName = (
  structure: FileStructure,
  options: GenerateTreeOptions,
): string => {
  const trailingSlashes =
    /\/*\s*$/.exec(structure.name)?.[0].replace(/\s/g, '').length ?? 0;
  const baseName = structure.name.replace(/\/*\s*$/, '');

  // A single trailing slash forces a folder. Two or more slashes fall back to
  // the indentation-based rule (folder iff it has children).
  const isDirectory =
    trailingSlashes === 1 ? true : structure.children.length > 0;

  let name = baseName;
  if (trailingSlashes >= 2) {
    // Preview with one fewer slash than typed
    name = `${baseName}${'/'.repeat(trailingSlashes - 1)}`;
  } else if (options.trailingDirSlash && isDirectory) {
    name = `${baseName}/`;
  }

  // Optionally prefix the name with its full path
  if (options.fullPath && structure.parent) {
    const parts: string[] = [];
    let current: FileStructure | null = structure.parent;
    while (current) {
      parts.unshift(current.name.replace(/\/*\s*$/, ''));
      current = current.parent;
    }
    if (!options.rootDot) {
      parts.shift();
    }
    name = parts.length ? `${parts.join('/')}/${name}` : name;
  }

  return options.emoji
    ? `${isDirectory ? options.folderIcon : options.fileIcon} ${name}`
    : name;
};

/**
 * A utility function do determine if a file or folder
 * is the last child of its parent
 * @param structure The file or folder to test
 */
const isLastChild = (structure: FileStructure): boolean =>
  Boolean(structure.parent && last(structure.parent.children) === structure);
