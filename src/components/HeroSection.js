import React from 'react';
import { Segment, Header } from 'semantic-ui-react';

const HeroSection = () => {
  return (
    <Segment
      textAlign="center"
      vertical
      style={{
        backgroundImage: `url("/images/deakin-bg.jpg")`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        padding: '8em 1em',
        color: 'white',
        minHeight: '300px',
      }}
    >
      <Header as="h1" style={{ fontSize: '3em', marginBottom: '0.5em', color: 'White' }}>
        Welcome to DEV@Deakin
      </Header>
      <p style={{ fontSize: '1.33em' }}>
        Your community for developers, by developers
      </p>
    </Segment>
  );
};

export default HeroSection;
