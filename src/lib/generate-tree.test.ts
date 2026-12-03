import { generateTree } from './generate-tree';
import { mockInput } from './mock-input';
import { parseInput } from './parse-input';

describe('generateTree', () => {
  it('returns an UTF-8 representation of the provided FileStructure object', () => {
    const actual = generateTree(parseInput(mockInput));

    const expected = `
.
└── Use indentation
    ├── to indicate
    │   ├── file
    │   ├── and
    │   ├── folder
    │   └── nesting.
    ├── You can even
    │   └── use
    │       ├── markdown
    │       └── bullets!
    └── or a slash
        └── to indicate
            └── a folder

    `.trim();

    expect(actual).toEqual(expected);
  });

  it('returns an ASCII representation of the provided FileStructure object', () => {
    const actual = generateTree(parseInput(mockInput), { charset: 'ascii' });

    const expected = `
.
\`-- Use indentation
    |-- to indicate
    |   |-- file
    |   |-- and
    |   |-- folder
    |   \`-- nesting.
    |-- You can even
    |   \`-- use
    |       |-- markdown
    |       \`-- bullets!
    \`-- or a slash
        \`-- to indicate
            \`-- a folder

    `.trim();

    expect(actual).toEqual(expected);
  });

  it('does not render lines for parent directories that have already printed all of their children', () => {
    const input = `

grandparent
  parent
    child
  parent
    child
      grandchild

    `;

    const actual = generateTree(parseInput(input));

    const expected = `
.
└── grandparent
    ├── parent
    │   └── child
    └── parent
        └── child
            └── grandchild

        `.trim();

    expect(actual).toEqual(expected);
  });

  it('appends a trailing slash to directories if trailingDirSlash === true', () => {
    const input = `

grandparent
  parent/
    child
  parent//
    child
      grandchild

    `;

    const actual = generateTree(parseInput(input), { trailingDirSlash: true });

    const expected = `
.
└── grandparent/
    ├── parent/
    │   └── child
    └── parent/
        └── child/
            └── grandchild

        `.trim();

    expect(actual).toEqual(expected);
  });

  it("prints each items' full path if fullPath === true", () => {
    const input = `

grandparent
  parent/
    child
  parent//
    child
      grandchild

    `;

    const actual = generateTree(parseInput(input), { fullPath: true });

    const expected = `
.
└── ./grandparent
    ├── ./grandparent/parent
    │   └── ./grandparent/parent/child
    └── ./grandparent/parent/
        └── ./grandparent/parent/child
            └── ./grandparent/parent/child/grandchild

        `.trim();

    expect(actual).toEqual(expected);
  });

  it('does not render the root dot if rootDot === false', () => {
    const input = `

grandparent
  parent
    child
  parent
    child
      grandchild

    `;

    const actual = generateTree(parseInput(input), { rootDot: false });

    const expected = `
grandparent
├── parent
│   └── child
└── parent
    └── child
        └── grandchild

        `.trim();

    expect(actual).toEqual(expected);
  });

  it('prefixes folders with 📂 and files with 📝 if emoji === true', () => {
    const input = `

grandparent
  parent
    child
  parent//
    child
      grandchild

    `;

    const actual = generateTree(parseInput(input), { emoji: true });

    const expected = `
.
└── 📂 grandparent
    ├── 📂 parent
    │   └── 📝 child
    └── 📂 parent/
        └── 📂 child
            └── 📝 grandchild

    `.trim();

    expect(actual).toEqual(expected);
  });

  it('treats a single trailing slash as a folder and hides the slash', () => {
    const input = `

grandparent
  only/
  file

    `;

    const actual = generateTree(parseInput(input), { emoji: true });

    const expected = `
.
└── 📂 grandparent
    ├── 📂 only
    └── 📝 file

    `.trim();

    expect(actual).toEqual(expected);
  });

  it('shows the slash for a forced folder when trailingDirSlash === true', () => {
    const input = `

grandparent
  only/

    `;

    const actual = generateTree(parseInput(input), {
      emoji: true,
      trailingDirSlash: true,
    });

    const expected = `
.
└── 📂 grandparent/
    └── 📂 only/

    `.trim();

    expect(actual).toEqual(expected);
  });

  it('treats two or more trailing slashes as a file when there are no children', () => {
    const input = `

grandparent
  parent//

    `;

    const actual = generateTree(parseInput(input), { emoji: true });

    const expected = `
.
└── 📂 grandparent
    └── 📝 parent/

    `.trim();

    expect(actual).toEqual(expected);
  });
});
