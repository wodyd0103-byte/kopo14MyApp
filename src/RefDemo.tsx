// 12강 — useRef로 화면 요소 직접 조작
//  ① ref 만들기  ② 요소에 연결  ③ 조작(focus / scrollTo)
// ref.current = 연결된 실제 요소. ?. 은 아직 연결 안 됐을 때(null) 안전하게 넘기는 표기.
import { useRef } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
} from 'react-native';

function RefDemo() {
  const inputRef = useRef<TextInput>(null);
  const pwRef = useRef<TextInput>(null);

  return (
    <View style={styles.screen}>
      <TextInput
        ref={inputRef}
        placeholder="여기에 입력"
        style={styles.input}
      />
      <TouchableOpacity onPress={() => inputRef.current?.focus()}>
        <Text>입력칸으로 포커스</Text>
      </TouchableOpacity>

      {/* 응용 — 입력 후 '다음 칸'으로 포커스 이동 */}
      <TextInput
        placeholder="이메일"
        style={styles.input}
        onSubmitEditing={() => pwRef.current?.focus()}
      />
      <TextInput
        ref={pwRef}
        placeholder="비밀번호"
        style={styles.input}
        secureTextEntry
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, justifyContent: 'center', padding: 24 },
  input: { borderWidth: 1, padding: 10, marginBottom: 12 },
});

export default RefDemo;
