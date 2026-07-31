// 12강 실습④ — 입력 · 버튼 · 상태
// 입력 → 버튼(onPress) → 상태 변경 → 화면 갱신. 이 흐름이 로그인 화면의 뼈대다.
import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

function GreetingDemo() {
  const [name, setName] = useState('');
  const [greeting, setGreeting] = useState('');

  return (
    <View style={styles.box}>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="이름"
      />
      <TouchableOpacity
        style={styles.button}
        onPress={() => setGreeting(`${name}님 안녕하세요`)}
      >
        <Text style={styles.buttonText}>인사하기</Text>
      </TouchableOpacity>
      {greeting !== '' && <Text>{greeting}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    gap: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 10,
  },
  button: {
    backgroundColor: '#4a90e2',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },
  buttonText: { color: '#ffffff', fontWeight: 'bold' },
});

export default GreetingDemo;
