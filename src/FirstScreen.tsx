// 11강 ⑤ 첫 화면 수정해보기 — 원래 App.tsx에 있던 내용을 화면 파일로 옮긴 것
// 글자는 반드시 <Text> 안에, 스타일은 style={{}} 객체로 (className 아님)
import { StyleSheet, View, Text } from 'react-native';

function FirstScreen() {
  return (
    <View style={{ marginTop: 80, alignItems: 'center' }}>
      <Text style={{ fontFamily: 'Paperlogy-6SemiBold', fontSize: 24 }}>
        나의 첫 React Native 앱
      </Text>
      <Text style={styles.title}>제목</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { padding: 20, backgroundColor: '#ffffff' },
  title: { fontSize: 18, fontWeight: 'bold' },
});

export default FirstScreen;
