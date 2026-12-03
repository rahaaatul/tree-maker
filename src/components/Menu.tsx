import React from 'react';
import { connect } from 'react-redux';
import { bindActionCreators, Dispatch } from 'redux';
import { AppState } from '../store';
import { createRipple } from '../lib/ripple';
import {
  updateEmoji,
  updateFancy,
  updateFullPath,
  updateTrailingSlash,
  updateRootDot,
  updateFolderIcon,
  updateFileIcon,
} from '../store/options/actions';
import './Menu.scss';

// M3 filter chip
interface M3ChipProps {
  selected: boolean;
  onChange: () => void;
  label: string;
}

const M3Chip = ({ selected, onChange, label }: M3ChipProps) => (
  <button
    type="button"
    className={`m3-chip ${selected ? 'm3-chip--selected' : ''}`}
    aria-pressed={selected}
    onClick={onChange}
  >
    <span className="m3-chip__icon">
      <CheckIcon />
    </span>
    <span className="m3-chip__label">{label}</span>
  </button>
);

const GitHubIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="20"
    height="20"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14 0 1.54-.01 2.78-.01 3.16 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5z" />
  </svg>
);

const CheckIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="20"
    height="20"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
  </svg>
);

interface M3SliderProps {
  value: number;
  max: number;
  onChange: (value: number) => void;
  label: string;
}

const M3Slider = ({ value, max, onChange, label }: M3SliderProps) => {
  const trackRef = React.useRef<HTMLDivElement>(null);
  const [pressed, setPressed] = React.useState(false);
  const pct = max > 0 ? (value / max) * 100 : 0;

  const update = (clientX: number) => {
    const el = trackRef.current;
    if (!el || max <= 0) return;
    const rect = el.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    onChange(Math.round(ratio * max));
  };

  return (
    <div
      className="m3-slider__root"
      role="slider"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      tabIndex={0}
      ref={trackRef}
      onPointerDown={(e) => {
        setPressed(true);
        e.currentTarget.setPointerCapture(e.pointerId);
        update(e.clientX);
      }}
      onPointerMove={(e) => {
        if (pressed) update(e.clientX);
      }}
      onPointerUp={() => setPressed(false)}
      onPointerCancel={() => setPressed(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
          e.preventDefault();
          onChange(Math.min(max, value + 1));
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
          e.preventDefault();
          onChange(Math.max(0, value - 1));
        }
      }}
    >
      <div className="m3-slider__track">
        <div
          className="m3-slider__rail"
          style={{ left: `min(100%, calc(${pct}% + var(--m3-slider-gap)))` }}
        />
        <div
          className="m3-slider__active"
          style={{ width: `max(0px, calc(${pct}% - var(--m3-slider-gap)))` }}
        />
        <div
          className={`m3-slider__handle ${pressed ? 'is-pressed' : ''}`}
          style={{ left: `${pct}%` }}
        />
      </div>
    </div>
  );
};

type Theme = 'system' | 'light' | 'dark';

const THEME_ORDER: Theme[] = ['light', 'system', 'dark'];

const THEME_LABELS: Record<Theme, string> = {
  light: 'Light',
  dark: 'Dark',
  system: 'System',
};
type Palette =
  | 'teal'
  | 'violet'
  | 'blue'
  | 'green'
  | 'red'
  | 'orange'
  | 'pink'
  | 'cyan'
  | 'purple';

const PALETTE_ORDER: Palette[] = [
  'teal',
  'cyan',
  'blue',
  'violet',
  'purple',
  'pink',
  'red',
  'orange',
  'green',
];

const PALETTE_LABELS: Record<Palette, string> = {
  teal: 'Teal',
  cyan: 'Cyan',
  blue: 'Blue',
  violet: 'Violet',
  purple: 'Purple',
  pink: 'Pink',
  red: 'Red',
  orange: 'Orange',
  green: 'Green',
};
type Scheme =
  | 'tonal-spot'
  | 'vibrant'
  | 'expressive'
  | 'fruit-salad'
  | 'content'
  | 'fidelity'
  | 'rainbow'
  | 'neutral'
  | 'monochrome';

const SCHEME_ORDER: Scheme[] = [
  'tonal-spot',
  'vibrant',
  'expressive',
  'fruit-salad',
  'content',
  'fidelity',
  'rainbow',
  'neutral',
  'monochrome',
];

const SCHEME_LABELS: Record<Scheme, string> = {
  'tonal-spot': 'Tonal Spot',
  vibrant: 'Vibrant',
  expressive: 'Expressive',
  'fruit-salad': 'Fruit Salad',
  content: 'Content',
  fidelity: 'Fidelity',
  rainbow: 'Rainbow',
  neutral: 'Neutral',
  monochrome: 'Monochrome',
};

interface MenuState {
  sheetOpen: boolean;
  sheetClosing: boolean;
  theme: Theme;
  palette: Palette;
  scheme: Scheme;
}

interface MenuProps extends React.HtmlHTMLAttributes<HTMLDivElement> {
  fancy: boolean;
  fullPath: boolean;
  trailingSlash: boolean;
  rootDot: boolean;
  emoji: boolean;
  folderIcon: string;
  fileIcon: string;
  updateFancy: (newValue: boolean) => void;
  updateFullPath: (newValue: boolean) => void;
  updateTrailingSlash: (newValue: boolean) => void;
  updateRootDot: (newValue: boolean) => void;
  updateEmoji: (newValue: boolean) => void;
  updateFolderIcon: (newValue: string) => void;
  updateFileIcon: (newValue: string) => void;
}

export class Menu extends React.Component<MenuProps, MenuState> {
  state: MenuState = {
    sheetOpen: false,
    sheetClosing: false,
    theme: 'system',
    palette: 'blue',
    scheme: 'vibrant',
  };

  closeTimer: ReturnType<typeof setTimeout> | null = null;

  componentDidMount() {
    document.addEventListener('keydown', this.onKeyDown);

    let saved: string | null = null;
    try {
      saved = localStorage.getItem('TREE_THEME');
    } catch {
      saved = null;
    }
    const theme: Theme = THEME_ORDER.includes(saved as Theme)
      ? (saved as Theme)
      : 'system';
    this.applyTheme(theme);
    this.setState({ theme });

    let savedPalette: string | null = null;
    try {
      savedPalette = localStorage.getItem('TREE_PALETTE');
    } catch {
      savedPalette = null;
    }
    const palette: Palette = PALETTE_ORDER.includes(savedPalette as Palette)
      ? (savedPalette as Palette)
      : 'blue';
    this.applyPalette(palette);
    this.setState({ palette });

    let savedScheme: string | null = null;
    try {
      savedScheme = localStorage.getItem('TREE_SCHEME');
    } catch {
      savedScheme = null;
    }
    const scheme: Scheme = SCHEME_ORDER.includes(savedScheme as Scheme)
      ? (savedScheme as Scheme)
      : 'vibrant';
    this.applyScheme(scheme);
    this.setState({ scheme });
  }

  componentWillUnmount() {
    document.removeEventListener('keydown', this.onKeyDown);
    if (this.closeTimer) {
      clearTimeout(this.closeTimer);
    }
  }

  onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      this.closeSheet();
    }
  };

  openSheet = () => this.setState({ sheetOpen: true, sheetClosing: false });

  applyTheme = (theme: Theme) => {
    const root = document.documentElement;
    if (theme === 'system') {
      root.removeAttribute('data-theme');
    } else {
      root.setAttribute('data-theme', theme);
    }
    try {
      localStorage.setItem('TREE_THEME', theme);
    } catch {
      // ignore storage failures
    }
  };

  setTheme = (theme: Theme) => {
    this.applyTheme(theme);
    this.setState({ theme });
  };

  applyPalette = (palette: Palette) => {
    const root = document.documentElement;
    if (palette === 'blue') {
      root.removeAttribute('data-palette');
    } else {
      root.setAttribute('data-palette', palette);
    }
    try {
      localStorage.setItem('TREE_PALETTE', palette);
    } catch {
      // ignore storage failures
    }
  };

  setPalette = (palette: Palette) => {
    this.applyPalette(palette);
    this.setState({ palette });
  };

  applyScheme = (scheme: Scheme) => {
    const root = document.documentElement;
    if (scheme === 'vibrant') {
      root.removeAttribute('data-scheme');
    } else {
      root.setAttribute('data-scheme', scheme);
    }
    try {
      localStorage.setItem('TREE_SCHEME', scheme);
    } catch {
      // ignore storage failures
    }
  };

  setScheme = (scheme: Scheme) => {
    this.applyScheme(scheme);
    this.setState({ scheme });
  };

  closeSheet = () => {
    if (this.state.sheetClosing || !this.state.sheetOpen) {
      return;
    }
    this.setState({ sheetClosing: true });
    this.closeTimer = setTimeout(() => {
      this.setState({ sheetOpen: false, sheetClosing: false });
      this.closeTimer = null;
    }, 350);
  };

  renderSchemeSlider = () => (
    <div className="m3-seg-block">
      <div className="m3-seg-header">
        <div className="m3-seg-category">
          <span className="material-symbols-rounded">colors</span>
          <span>Scheme</span>
        </div>
        <div className="m3-slider__value">
          {SCHEME_LABELS[this.state.scheme]}
        </div>
      </div>
      <div className="m3-slider">
        <M3Slider
          value={SCHEME_ORDER.indexOf(this.state.scheme)}
          max={SCHEME_ORDER.length - 1}
          onChange={(v) => this.setScheme(SCHEME_ORDER[v])}
          label="Color scheme"
        />
      </div>
    </div>
  );

  renderPaletteControl = () => (
    <div className="m3-seg-block">
      <div className="m3-seg-header">
        <div className="m3-seg-category">
          <span className="material-symbols-rounded">palette</span>
          <span>Palette</span>
        </div>
        <div className="m3-slider__value">
          {PALETTE_LABELS[this.state.palette]}
        </div>
      </div>
      <div className="m3-slider">
        <M3Slider
          value={PALETTE_ORDER.indexOf(this.state.palette)}
          max={PALETTE_ORDER.length - 1}
          onChange={(v) => this.setPalette(PALETTE_ORDER[v])}
          label="Color palette"
        />
      </div>
    </div>
  );

  renderThemeControl = () => (
    <div className="m3-seg-block">
      <div className="m3-seg-header">
        <div className="m3-seg-category">
          <span className="material-symbols-rounded">routine</span>
          <span>Theme</span>
        </div>
        <div className="m3-slider__value">{THEME_LABELS[this.state.theme]}</div>
      </div>
      <div className="m3-slider">
        <M3Slider
          value={THEME_ORDER.indexOf(this.state.theme)}
          max={THEME_ORDER.length - 1}
          onChange={(v) => this.setTheme(THEME_ORDER[v])}
          label="Theme"
        />
      </div>
    </div>
  );

  renderToggles = () => (
    <div className="m3-seg-block">
      <div className="m3-seg-category">
        <span className="material-symbols-rounded">category</span>
        <span>Tree</span>
      </div>
      <div className="m3-chip-group">
        <M3Chip
          selected={this.props.emoji}
          onChange={() => this.props.updateEmoji(!this.props.emoji)}
          label="Emoji"
        />
        <M3Chip
          selected={this.props.fancy}
          onChange={() => this.props.updateFancy(!this.props.fancy)}
          label="Fancy"
        />
        <M3Chip
          selected={this.props.fullPath}
          onChange={() => this.props.updateFullPath(!this.props.fullPath)}
          label="Full path"
        />
        <M3Chip
          selected={this.props.rootDot}
          onChange={() => this.props.updateRootDot(!this.props.rootDot)}
          label="Root"
        />
        <M3Chip
          selected={this.props.trailingSlash}
          onChange={() =>
            this.props.updateTrailingSlash(!this.props.trailingSlash)
          }
          label="Trailing"
        />
      </div>
    </div>
  );

  renderEmoji = () => (
    <div className="m3-seg-block">
      <div className="m3-seg-category">
        <span className="material-symbols-rounded">emoji_symbols</span>
        <span>Emoji</span>
      </div>
      <div className="m3-seg-list">
        <div className="m3-seg-row">
          <span className="material-symbols-rounded m3-seg-leading-icon">
            folder
          </span>
          <span className="m3-seg-label">Folder Emoji</span>
          <input
            className="m3-seg-icon-input"
            value={this.props.folderIcon}
            onChange={(e) => this.props.updateFolderIcon(e.target.value)}
            aria-label="Folder emoji"
          />
        </div>
        <div className="m3-seg-row">
          <span className="material-symbols-rounded m3-seg-leading-icon">
            draft
          </span>
          <span className="m3-seg-label">File Emoji</span>
          <input
            className="m3-seg-icon-input"
            value={this.props.fileIcon}
            onChange={(e) => this.props.updateFileIcon(e.target.value)}
            aria-label="File emoji"
          />
        </div>
      </div>
    </div>
  );

  render() {
    // 'd-flex' class is applied by parent to allow for responsive behavior
    return (
      <>
        <div
          className={`menu m3-menu-row align-items-center ${this.props.className} flex-column flex-sm-row`}
        >
          <div
            className="m3-toolbar"
            role="group"
            aria-label="GitHub and settings"
          >
            <button
              type="button"
              className="m3-icon-btn m3-ripple-host"
              aria-label="View on GitHub"
              onPointerDown={createRipple}
              onClick={() =>
                window.open(
                  'https://github.com/rahaaatul/tree-maker/',
                  '_blank',
                  'noopener,noreferrer',
                )
              }
            >
              <span className="m3-icon">
                <GitHubIcon />
              </span>
            </button>

            <button
              className="m3-icon-btn m3-ripple-host"
              aria-label="Open settings"
              aria-expanded={this.state.sheetOpen}
              onClick={this.openSheet}
              onPointerDown={createRipple}
            >
              <span className="m3-icon">
                <span className="material-symbols-rounded">settings</span>
              </span>
            </button>
          </div>
        </div>

        {this.state.sheetOpen && (
          <div className="m3-sheet-root">
            <div
              className={`m3-scrim ${this.state.sheetClosing ? 'm3-scrim--closing' : ''}`}
              role="presentation"
              onClick={this.closeSheet}
            />
            <div
              className={`m3-sheet ${this.state.sheetClosing ? 'm3-sheet--closing' : ''}`}
              role="dialog"
              aria-modal="true"
              aria-label="Settings"
            >
              <div className="m3-sheet-header">
                <span className="m3-sheet-title">Settings</span>
                <button
                  className="m3-icon-btn m3-ripple-host"
                  aria-label="Close settings"
                  onClick={this.closeSheet}
                  onPointerDown={createRipple}
                >
                  <span className="m3-icon">
                    <span className="material-symbols-rounded">close</span>
                  </span>
                </button>
              </div>
              <div className="m3-sheet-content">
                {this.renderToggles()}
                {this.renderEmoji()}
                {this.renderThemeControl()}
                {this.renderPaletteControl()}
                {this.renderSchemeSlider()}
              </div>
            </div>
          </div>
        )}
      </>
    );
  }
}

const mapStateToProps = (state: AppState) => ({
  fancy: state.options.fancy,
  fullPath: state.options.fullPath,
  trailingSlash: state.options.trailingSlash,
  rootDot: state.options.rootDot,
  emoji: state.options.emoji,
  folderIcon: state.options.folderIcon,
  fileIcon: state.options.fileIcon,
});

const mapDispatchToProps = (dispatch: Dispatch) =>
  bindActionCreators(
    {
      updateEmoji,
      updateFancy,
      updateFullPath,
      updateTrailingSlash,
      updateRootDot,
      updateFolderIcon,
      updateFileIcon,
    },
    dispatch,
  );

export default connect(mapStateToProps, mapDispatchToProps)(Menu);
