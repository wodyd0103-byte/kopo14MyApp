// 12강 실습⑥ — 자율: 문의 폼
// 완성 기준
//  1 입력칸 3개 이상(이름·이메일·문의), 각각 useState로 관리
//  2 문의 내용은 multiline 사용
//  3 이메일칸은 keyboardType='email-address'
//  4 보내기 버튼은 TouchableOpacity + onPress
//  5 버튼 누르면 입력값을 합쳐 결과 메시지 (비면 안내)
//  6 스타일은 StyleSheet.create로 정의해 적용
import { useState } from 'react';
import {
  ScrollView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
} from 'react-native';

function Inquiry() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [content, setContent] = useState('');
  const [result, setResult] = useState('');

  const handleSend = () => {
    if (name === '' || email === '' || content === '') {
      setResult('이름 · 이메일 · 문의 내용을 모두 입력해 주세요.');
      return;
    }
    setResult(`${name}님(${email})의 문의가 접수되었습니다.\n내용: ${content}`);
    // 도전 항목 ② — 보낸 뒤 입력칸 비우기
    setName('');
    setEmail('');
    setContent('');
  };

  const isEmpty = name === '' || email === '' || content === '';

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.card}>
          <Text style={styles.title}>문의하기</Text>

          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="이름"
          />
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            placeholder="이메일"
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <TextInput
            style={[styles.input, styles.textarea]}
            value={content}
            onChangeText={setContent}
            placeholder="문의 내용 (여러 줄)"
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />

          {/* 도전 항목 ① — 글자 수 표시 */}
          <Text style={styles.counter}>{content.length}자</Text>

          {/* 도전 항목 ③ — 배열 스타일 + 조건으로 버튼 비활성 느낌 */}
          <TouchableOpacity
            style={[styles.button, isEmpty && styles.buttonDisabled]}
            onPress={handleSend}
          >
            <Text style={styles.buttonText}>보내기</Text>
          </TouchableOpacity>

          {result !== '' && <Text style={styles.result}>{result}</Text>}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f2f2f2' },
  container: { flexGrow: 1, justifyContent: 'center', padding: 24 },
  card: { backgroundColor: '#ffffff', borderRadius: 16, padding: 24, gap: 12 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 8 },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
  },
  textarea: { height: 100 },
  counter: { fontSize: 12, color: '#888', textAlign: 'right' },
  button: {
    backgroundColor: '#4a90e2',
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
  },
  buttonDisabled: { backgroundColor: '#bbbbbb' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  result: { fontSize: 15, color: '#2c7a2c', lineHeight: 22 },
});

export default Inquiry;
