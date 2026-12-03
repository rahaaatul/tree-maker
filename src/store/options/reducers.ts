import { getSavedState } from '../persistence/saved-state';
import {
  OptionActionTypes,
  OptionsState,
  UPDATE_EMOJI,
  UPDATE_FANCY,
  UPDATE_FULL_PATH,
  UPDATE_ROOT_DOT,
  UPDATE_TRAILING_SLASH,
  UPDATE_FOLDER_ICON,
  UPDATE_FILE_ICON,
} from './types';

const defaultState: OptionsState = {
  fancy: true,
  fullPath: false,
  trailingSlash: false,
  rootDot: false,
  emoji: true,
  folderIcon: '📂',
  fileIcon: '📝',
};

const savedState = getSavedState();

const initialState = savedState
  ? { ...defaultState, ...savedState.options }
  : defaultState;

export function optionsReducer(
  state = initialState,
  action: OptionActionTypes,
): OptionsState {
  switch (action.type) {
    case UPDATE_FANCY:
      return {
        ...state,
        fancy: action.newValue,
      };
    case UPDATE_FULL_PATH:
      return {
        ...state,
        fullPath: action.newValue,
      };
    case UPDATE_TRAILING_SLASH:
      return {
        ...state,
        trailingSlash: action.newValue,
      };
    case UPDATE_ROOT_DOT:
      return {
        ...state,
        rootDot: action.newValue,
      };
    case UPDATE_EMOJI:
      return {
        ...state,
        emoji: action.newValue,
      };
    case UPDATE_FOLDER_ICON:
      return {
        ...state,
        folderIcon: action.newValue,
      };
    case UPDATE_FILE_ICON:
      return {
        ...state,
        fileIcon: action.newValue,
      };
    default:
      return state;
  }
}
