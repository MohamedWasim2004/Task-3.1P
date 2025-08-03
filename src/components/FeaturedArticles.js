import React from 'react';
import { Card, Icon } from 'semantic-ui-react';

const articles = [
  {
    title: 'React Basics',
    description: 'Learn JSX, Components, and Props',
    author: 'Ver Kessler',
    rating: 5
  },
  {
    title: 'Semantic UI Intro',
    description: 'Style React apps easily',
    author: 'Hilda Welch',
    rating: 4.8
  },
  {
    title: 'GitHub Setup',
    description: 'Version control and collaboration',
    author: 'Rudolph Weber',
    rating: 4.9
  }
];

const FeaturedArticles = () => {
  return (
    <div style={{ padding: '2em' }}>
      <h2>Featured Articles</h2>
      <Card.Group itemsPerRow={3}>
        {articles.map((article, index) => (
          <Card key={index}>
            <div className="card-image-hover">
              <img
                src={`https://picsum.photos/300/200?random=${index + 1}`}
                alt="article"
                style={{ width: '100%', height: 'auto' }}
              />
            </div>
            <Card.Content>
              <Card.Header>{article.title}</Card.Header>
              <Card.Meta>e.g. React CLI View</Card.Meta>
              <Card.Description>{article.description}</Card.Description>
              <div style={{ marginTop: '0.5em', fontStyle: 'italic' }}>
                by {article.author}
              </div>
            </Card.Content>
            <Card.Content extra>
              <Icon name="star" color="yellow" /> {article.rating}
            </Card.Content>
          </Card>
        ))}
      </Card.Group>
    </div>
  );
};

export default FeaturedArticles;
