import React from 'react';
import { Card, Icon } from 'semantic-ui-react';

const tutorials = [
  {
    title: 'Deploy with Netlify',
    description: 'Step-by-step guide for beginners',
    author: 'Stephon Miller',
    rating: 5
  },
  {
    title: 'React Router',
    description: 'Navigation made easy',
    author: 'Esperanza McDermott',
    rating: 4.9
  },
  {
    title: 'React Hooks',
    description: 'Intro to useState and useEffect',
    author: 'Ryles54',
    rating: 5
  }
];

const Tutorials = () => {
  return (
    <div style={{ padding: '2em' }}>
      <h2>Latest Tutorials</h2>
      <Card.Group itemsPerRow={3}>
        {tutorials.map((tut, index) => (
          <Card key={index}>
            <div className="card-image-hover">
              <img
                src={`https://picsum.photos/300/200?random=${index + 10}`}
                alt="tutorial"
                style={{ width: '100%', height: 'auto' }}
              />
            </div>
            <Card.Content>
              <Card.Header>{tut.title}</Card.Header>
              <Card.Meta>e.g. Express</Card.Meta>
              <Card.Description>{tut.description}</Card.Description>
              <div style={{ marginTop: '0.5em', fontStyle: 'italic' }}>
                by {tut.author}
              </div>
            </Card.Content>
            <Card.Content extra>
              <Icon name="star" color="yellow" /> {tut.rating}
            </Card.Content>
          </Card>
        ))}
      </Card.Group>
    </div>
  );
};

export default Tutorials;
