import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Modal from 'react-native-modal';
import Icon from 'react-native-vector-icons/Ionicons';

function ModalDemo() {
  const [visible, setVisible] = useState(false);
  return (
    <View style={styles.screen}>
      {/* 아이콘이 네모(□)로 보이면 폰트가 APK에 안 들어간 것 → yarn android로 재빌드 */}
      <Icon name="heart" size={24} color="red" style={styles.icon} />
      <Icon name="home" size={28} color="red" style={styles.icon} />
      <Icon name="search" size={24} color="red" style={styles.icon} />

      <TouchableOpacity style={styles.button} onPress={() => setVisible(true)}>
        <Text style={styles.buttonText}>모달 열기</Text>
      </TouchableOpacity>
      <Modal
        isVisible={visible}
        onBackdropPress={() => setVisible(false)}
        backdropOpacity={0.5}
        // coverScreen={false} — 이 화면은 하단 탭(Material Top Tabs) 안에 있다.
        // 탭은 react-native-pager-view 위에서 도는데, 그 안에서는 안드로이드
        // 네이티브 Modal 창이 화면에 안 붙는다. false로 두면 네이티브 창 대신
        // 이 화면 위에 겹쳐서 그리므로 정상적으로 보인다.
        coverScreen={false}
      >
        <View style={styles.box}>
          <Text style={styles.title}>안녕하세요</Text>
          <Text>react-native-modal로 띄운 창입니다.</Text>
          <TouchableOpacity
            style={styles.button}
            onPress={() => setVisible(false)}
          >
            <Text style={styles.buttonText}>닫기</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
}
const styles = StyleSheet.create({
  screen: { flex: 1, justifyContent: 'center', padding: 24 },
  icon: { alignSelf: 'center', marginBottom: 16 },
  button: {
    backgroundColor: '#4a90e2',
    borderRadius: 8,
    padding: 14,
    alignItems: 'center',
  },
  buttonText: { color: '#ffffff', fontWeight: 'bold' },
  box: { backgroundColor: '#ffffff', borderRadius: 16, padding: 24, gap: 12 },
  title: { fontSize: 18, fontWeight: 'bold' },
});
export default ModalDemo;
