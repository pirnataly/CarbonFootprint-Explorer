import React from 'react';
import classes from './Loading.module.css';

const Loading = () => {
  return <div data-testid="loader" className={classes.spinner} />;
};

export default Loading;
