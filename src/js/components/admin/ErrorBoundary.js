import React from 'react';
import { Alert, Button } from 'react-bootstrap';
import PropTypes from 'prop-types';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error('ProfileEditor error boundary caught:', error, info.componentStack);
  }

  handleDownload() {
    const { profile } = this.props;
    if (!profile) return;
    const a = document.createElement('a');
    a.href = 'data:application/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(profile, null, 2));
    a.download = (profile.id || 'profile') + '.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  render() {
    const { error } = this.state;
    if (error) {
      const { onReset, profile } = this.props;
      return (
        <Alert variant="danger" className="mt-3">
          <Alert.Heading>Something went wrong</Alert.Heading>
          <p>{error.message || 'An unexpected error occurred while rendering the profile editor.'}</p>
          <p className="mb-2 text-muted small">Unsaved changes will be lost when navigating away.</p>
          <div className="d-flex gap-2">
            {profile && (
              <Button variant="outline-secondary" onClick={() => this.handleDownload()}>
                Download profile JSON
              </Button>
            )}
            {onReset && (
              <Button variant="outline-danger" onClick={() => { this.setState({ error: null }); onReset(); }}>
                Back to profiles list
              </Button>
            )}
          </div>
        </Alert>
      );
    }
    return this.props.children;
  }
}

ErrorBoundary.propTypes = {
  children: PropTypes.node.isRequired,
  onReset: PropTypes.func,
  profile: PropTypes.object,
};

ErrorBoundary.defaultProps = {
  onReset: null,
  profile: null,
};

export default ErrorBoundary;
