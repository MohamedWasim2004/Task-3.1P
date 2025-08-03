import React, { useState } from 'react';
import {
  Container,
  Grid,
  Input,
  Icon,
  Segment,
  Message,
} from 'semantic-ui-react';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = () => {
    if (email.trim() !== '') {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000); // Hide after 3 seconds
    }
  };

  return (
    <>
      {/* Newsletter Sign-Up Section */}
      <Segment vertical style={{ background: '#333', padding: '2em' }}>
        <Container>
          <Grid stackable verticalAlign="middle">
            <Grid.Row columns={2}>
              <Grid.Column>
                <h3 style={{ color: 'white' }}>SIGN UP FOR OUR DAILY INSIDER</h3>
              </Grid.Column>
              <Grid.Column textAlign="right">
                <Input
                  action={{
                    color: 'black',
                    labelPosition: 'right',
                    icon: 'mail',
                    content: 'Subscribe',
                    onClick: handleSubscribe,
                  }}
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </Grid.Column>
            </Grid.Row>
            {subscribed && (
              <Grid.Row>
                <Grid.Column>
                  <Message positive>
                    <Message.Header>Subscribed successfully!</Message.Header>
                    <p>You’ll now receive our daily insider updates.</p>
                  </Message>
                </Grid.Column>
              </Grid.Row>
            )}
          </Grid>
        </Container>
      </Segment>

      {/* Main Footer Section */}
      <Segment vertical style={{ background: '#009688', color: 'white', padding: '3em 0em' }}>
        <Container>
          <Grid divided stackable>
            <Grid.Row>
              <Grid.Column width={4}>
                <h4>Explore</h4>
                <p>Home</p>
                <p>Questions</p>
                <p>Articles</p>
                <p>Tutorials</p>
              </Grid.Column>
              <Grid.Column width={4}>
                <h4>Support</h4>
                <p>FAQs</p>
                <p>Help</p>
                <p>Contact Us</p>
              </Grid.Column>
              <Grid.Column width={4}>
                <h4>Stay connected</h4>
                <Icon name="facebook f" size="large" />
                <Icon name="twitter" size="large" />
                <Icon name="instagram" size="large" />
              </Grid.Column>
            </Grid.Row>
          </Grid>
        </Container>
      </Segment>

      {/* Bottom Bar */}
      <Segment textAlign="center" vertical style={{ background: '#004D40', color: 'white', padding: '1em' }}>
        <Container>
          DEV@Deakin 2025 &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp; Privacy Policy &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp; Terms &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp; Code of Conduct
        </Container>
      </Segment>
    </>
  );
};

export default Footer;
