import {
  UPDATE_EMOJI,
  UPDATE_FANCY,
  UPDATE_FULL_PATH,
  UPDATE_TRAILING_SLASH,
  UPDATE_ROOT_DOT,
  UPDATE_FOLDER_ICON,
  UPDATE_FILE_ICON,
} from './types';

export function updateFancy(newValue: boolean) {
  return {
    type: UPDATE_FANCY,
    newValue,
  };
}

export function updateFullPath(newValue: boolean) {
  return {
    type: UPDATE_FULL_PATH,
    newValue,
  };
}

export function updateTrailingSlash(newValue: boolean) {
  return {
    type: UPDATE_TRAILING_SLASH,
    newValue,
  };
}

export function updateRootDot(newValue: boolean) {
  return {
    type: UPDATE_ROOT_DOT,
    newValue,
  };
}

export function updateEmoji(newValue: boolean) {
  return {
    type: UPDATE_EMOJI,
    newValue,
  };
}

export function updateFolderIcon(newValue: string) {
  return {
    type: UPDATE_FOLDER_ICON,
    newValue,
  };
}

export function updateFileIcon(newValue: string) {
  return {
    type: UPDATE_FILE_ICON,
    newValue,
  };
}
