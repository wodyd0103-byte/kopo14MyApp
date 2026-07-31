// Context 실습 — '값을 바꾸는' 쪽
// Test와 형제 관계인데도 props 없이 같은 상태를 바꾼다. 이게 Context의 핵심.
import { View, Text, Button, StyleSheet } from 'react-native';
import { useTestState } from './Context';

function Test2() {
  const { setName } = useTestState();

  return (
    <View style={styles.box}>
      <Text style={styles.label}>Test2 — 값을 바꾸는 컴포넌트</Text>
      <Button title="김철수로 변경" onPress={() => setName('김철수')} />
      <Button title="홍길동으로 되돌리기" onPress={() => setName('홍길동')} />
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#fff7e6',
  },
  label: { fontSize: 14, color: '#666', marginBottom: 8 },
});

export default Test2;
