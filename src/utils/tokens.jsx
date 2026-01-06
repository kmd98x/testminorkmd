import React from 'react';

// Player token types
export const TOKEN_TYPES = {
  CAT: 'cat',
  CAR: 'car',
  HAT: 'hat',
  DOG: 'dog'
};

export const TOKEN_LABELS = {
  [TOKEN_TYPES.CAT]: 'Kat',
  [TOKEN_TYPES.CAR]: 'Auto',
  [TOKEN_TYPES.HAT]: 'Hoed',
  [TOKEN_TYPES.DOG]: 'Hond'
};

// SVG icons for tokens
export const TokenIcon = ({ type, color, size = 24 }) => {
  const style = { fill: color, stroke: '#fff', strokeWidth: '2' };
  
  switch (type) {
    case TOKEN_TYPES.CAT:
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" style={style}>
          <path d="M12 2C8.13 2 5 5.13 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.87-3.13-7-7-7zm-2 12v-1h4v1h-4zm0-3v-1h4v1h-4zm1-4.5c-.83 0-1.5-.67-1.5-1.5S10.17 7 11 7s1.5.67 1.5 1.5S11.83 10 11 10.5z"/>
        </svg>
      );
    case TOKEN_TYPES.CAR:
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" style={style}>
          <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z"/>
        </svg>
      );
    case TOKEN_TYPES.HAT:
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" style={style}>
          <path d="M12 3L4 9v12h16V9l-8-6zm0 2.18l6 4.5v8.82H6V9.68l6-4.5zM8 12h8v2H8v-2z"/>
        </svg>
      );
    case TOKEN_TYPES.DOG:
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" style={style}>
          <path d="M12 2C9.24 2 7 4.24 7 7c0 2.85 2.92 7.21 5 9.88 2.11-2.69 5-7 5-9.88 0-2.76-2.24-5-5-5zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
        </svg>
      );
    default:
      return <circle cx={size/2} cy={size/2} r={size/3} style={style} />;
  }
};

