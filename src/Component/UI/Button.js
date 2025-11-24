import React from 'react';

import classes from './Button.module.css';

const Button = (props) => {
  return (
    <button
      className={classes.button}
      type={props.type || 'button'} //default value fallback to Button
      onClick={props.onClick}
    >
      {props.children}
    </button>
  );
};

export default Button;
