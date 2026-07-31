// 12강 실습① — Flexbox 박스 3개
// 주석 친 값으로 바꿔가며 화면 변화를 관찰한다.
import { View, Text, StyleSheet } from 'react-native';

function FlexDemo() {
  return (
    <View style={styles.container}>
      <View style={styles.box}>
        <Text>1</Text>
      </View>
      <View style={styles.box}>
        <Text>2</Text>
      </View>
      <View style={styles.box}>
        <Text>3</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    flexDirection: 'row', // 'column'으로 바꿔보기
    justifyContent: 'space-between', // 'center'
    alignItems: 'center', // 'flex-start'
  },
  box: {
    width: 60,
    height: 60,
    backgroundColor: '#cfe3ff',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default FlexDemo;
