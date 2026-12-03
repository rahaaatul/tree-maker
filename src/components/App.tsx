import React from 'react';
import { connect } from 'react-redux';
import CopyToClipboardComponent from 'react-copy-to-clipboard';
import './App.scss';
import Input from './Input';
import Menu from './Menu';
import Tree from './Tree';
import { createRipple } from '../lib/ripple';
import { AppState as ReduxAppState, getTree } from '../store';

const Copy = CopyToClipboardComponent as unknown as React.FC<{
  text: string;
  children?: React.ReactNode;
}>;

interface AppState {
  networkStatus: 'offline' | 'online';
  copyAnimating: boolean;
}

interface AppProps {
  tree: string;
}

export class App extends React.Component<AppProps, AppState> {
  state: AppState = {
    networkStatus: window.navigator.onLine ? 'online' : 'offline',
    copyAnimating: false,
  };

  triggerCopyAnim = () => {
    this.setState({ copyAnimating: true });
    setTimeout(() => this.setState({ copyAnimating: false }), 500);
  };

  componentDidMount() {
    window.addEventListener('offline', () =>
      this.setState({ networkStatus: 'offline' }),
    );
    window.addEventListener('online', () =>
      this.setState({ networkStatus: 'online' }),
    );
  }

  render() {
    return (
      <div
        className={`app p-3 d-flex w-100 min-vh-100 position-absolute flex-column ${this.state.networkStatus}`}
      >
        <div className="m3-float m3-float--header flex-grow-0 flex-shrink-0 d-flex align-items-center mb-2 px-3 py-2">
          <div className="flex-grow-0 flex-shrink-0 d-flex align-items-center flex-column flex-sm-row text-start">
            <h1 className="me-4 mb-0 d-flex align-items-center gap-2">
              <span className="material-symbols-outlined" aria-hidden="true">
                nature
              </span>
              <span className="app-title-text">Tree Maker</span>
            </h1>
          </div>
          <Menu className="flex-even ps-4 d-flex" />
        </div>
        <div className="flex-grow-1 d-flex flex-column flex-lg-row min-height-0">
          <div className="m3-float flex-even d-flex me-0 mb-2 mb-lg-0 me-lg-2 min-height-0">
            <Input className="flex-grow-1" />
          </div>
          <div className="m3-float flex-even d-flex min-height-0 m3-preview">
            <Tree className="flex-grow-1" />
            <Copy text={this.props.tree}>
              <button
                type="button"
                className="m3-preview-copy m3-ripple-host"
                aria-label="Copy tree"
                onPointerDown={createRipple}
                onCopy={this.triggerCopyAnim}
              >
                <span
                  className={`material-symbols-rounded m3-copy-icon ${
                    this.state.copyAnimating ? 'is-animating' : ''
                  }`}
                >
                  mirror_stack
                </span>
              </button>
            </Copy>
          </div>
        </div>
      </div>
    );
  }
}

export default connect((state: ReduxAppState) => ({
  tree: getTree(state),
}))(App);
