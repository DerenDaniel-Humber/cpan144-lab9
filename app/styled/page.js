'use client';

import styles from './StyledPage.module.css';
import styled from 'styled-components';

const StyledButton = styled.button`
  margin-top: 20px;
  padding: 10px 20px;
  background-color: ${(props) => (props.$primary ? 'blue' : 'gray')};
  color: white;
  border: none;
  cursor: pointer;
`;

export default function StyledPage() {
  const headerStyle = {
    backgroundColor: 'lightblue',
    fontSize: '24px',
    padding: '20px',
    textAlign: 'center',
  };

  return (
    <div className={styles.container}>
      <h1 style={headerStyle}>Styled Page</h1>

      <button className={styles.button}>
        CSS Module Button
      </button>

      <StyledButton $primary={true}>
        Styled Component Button
      </StyledButton>
    </div>
  );
}