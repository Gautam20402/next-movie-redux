'use client';
import React from 'react';
import DetailsPage from '../../../../components/DetailsPage';

export default function MovieDetailsPage({ params }) {
 
  const resolvedParams = React.use(params);
  const { id } = resolvedParams;

  return <DetailsPage id={id} />;
}
