// Context 실습 — '값을 읽는' 쪽
// props로 안 받고 useTestState()로 바로 꺼내 쓴다.
import { View, Text, StyleSheet } from 'react-native';
import { useTestState } from './Context';

function Test() {
  const { name } = useTestState();

  return (
    <View style={styles.box}>
      <Text style={styles.label}>Test — 값을 읽는 컴포넌트</Text>
      <Text style={styles.name}>{name}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#eaf2ff',
  },
  label: { fontSize: 14, color: '#666', marginBottom: 8 },
  name: { fontSize: 32, fontWeight: 'bold' },
});

export default Test;
