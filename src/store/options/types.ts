export interface OptionsState {
  fancy: boolean;
  fullPath: boolean;
  trailingSlash: boolean;
  rootDot: boolean;
  emoji: boolean;
  folderIcon: string;
  fileIcon: string;
}

export const UPDATE_FANCY = 'UPDATE_FANCY';
export const UPDATE_FULL_PATH = 'UPDATE_FULL_PATH';
export const UPDATE_TRAILING_SLASH = 'UPDATE_TRAILING_SLASH';
export const UPDATE_ROOT_DOT = 'UPDATE_ROOT_DOT';
export const UPDATE_EMOJI = 'UPDATE_EMOJI';
export const UPDATE_FOLDER_ICON = 'UPDATE_FOLDER_ICON';
export const UPDATE_FILE_ICON = 'UPDATE_FILE_ICON';

interface UpdateFancyAction {
  type: typeof UPDATE_FANCY;
  newValue: boolean;
}

interface UpdateFullPathAction {
  type: typeof UPDATE_FULL_PATH;
  newValue: boolean;
}

interface UpdateTrailingSlashAction {
  type: typeof UPDATE_TRAILING_SLASH;
  newValue: boolean;
}

interface UpdateRootDotAction {
  type: typeof UPDATE_ROOT_DOT;
  newValue: boolean;
}

interface UpdateEmojiAction {
  type: typeof UPDATE_EMOJI;
  newValue: boolean;
}

interface UpdateFolderIconAction {
  type: typeof UPDATE_FOLDER_ICON;
  newValue: string;
}

interface UpdateFileIconAction {
  type: typeof UPDATE_FILE_ICON;
  newValue: string;
}

export type OptionActionTypes =
  | UpdateFancyAction
  | UpdateFullPathAction
  | UpdateTrailingSlashAction
  | UpdateRootDotAction
  | UpdateEmojiAction
  | UpdateFolderIconAction
  | UpdateFileIconAction;
