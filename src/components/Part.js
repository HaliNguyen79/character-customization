import React from 'react';

export function Part({ img, action }) {
  return <img src={img} onClick={action} />;
}

