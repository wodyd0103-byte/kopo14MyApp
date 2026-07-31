import React from 'react';
import { Text } from 'react-native';
import { useRoute } from '@react-navigation/native';

export default function Params() {
  const route = useRoute();

  const { id, name } = route.params as {
    id: number;
    name: string;
  };

  return (
    <Text>
      {id}번 - {name}
    </Text>
  );
}
