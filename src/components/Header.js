import React from 'react';
import { Menu, Input, Button } from 'semantic-ui-react';

const Header = () => {
  return (
    <Menu inverted>
      <Menu.Item header>DEV@Deakin</Menu.Item>

      <Menu.Menu position='right'>
        <Menu.Item>
          <Input
            icon={{ name: 'search', circular: true, link: true }}
            placeholder='Search...'
          />
        </Menu.Item>
        <Menu.Item>
          <Button basic inverted size='small'>
            Post
          </Button>
        </Menu.Item>
        <Menu.Item>
          <Button basic inverted size='small'>
            Login
          </Button>
        </Menu.Item>
      </Menu.Menu>
    </Menu>
  );
};

export default Header;
