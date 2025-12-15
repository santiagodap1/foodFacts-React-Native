import React from 'react';
import { AppNavigator } from './navigation/AppNavigator';
import { AppProviders } from './providers/AppProviders';

const App = () => {
  return (
    <AppProviders>
      <AppNavigator />
    </AppProviders>
  );
};

export default App;
