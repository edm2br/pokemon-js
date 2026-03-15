import React from "react";
import styled from "styled-components";

const ErrorContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  width: 100%;
  background: #f8f8f8;
  color: #333;
  font-family: "Pokemon GB", monospace;
  font-size: 8px;
  text-align: center;
  padding: 16px;
`;

const ErrorTitle = styled.div`
  font-size: 10px;
  margin-bottom: 12px;
`;

const RetryButton = styled.button`
  margin-top: 16px;
  padding: 8px 16px;
  background: #333;
  color: white;
  border: none;
  cursor: pointer;
  font-family: "Pokemon GB", monospace;
  font-size: 8px;
`;

interface ErrorBoundaryState {
  hasError: boolean;
}

class ErrorBoundary extends React.Component<
  React.PropsWithChildren,
  ErrorBoundaryState
> {
  constructor(props: React.PropsWithChildren) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  handleRetry = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (this.state.hasError) {
      return (
        <ErrorContainer>
          <ErrorTitle>Something went wrong!</ErrorTitle>
          <div>An error occurred in the game.</div>
          <RetryButton onClick={this.handleRetry}>Retry</RetryButton>
        </ErrorContainer>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
