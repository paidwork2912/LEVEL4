import { Component } from "react";

/** Keeps a rendering failure inside the app from blanking the whole document. */
export default class AppErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, details) {
    // Keep diagnostics in the browser console without exposing internals in UI.
    console.error("Application rendering error", error, details);
  }

  render() {
    if (this.state.error) {
      return (
        <main className="route-loading" role="alert">
          <strong>Something went wrong while displaying this page.</strong>
          <p>Please refresh the page or return to the home page.</p>
          {import.meta.env.DEV && <pre>{this.state.error.message}</pre>}
          <a className="button button-gold" href="/">Go to home</a>
        </main>
      );
    }
    return this.props.children;
  }
}
