// 11강 실습① — 프로필 화면
// ScrollView · Image · Text · View · StyleSheet
// 13강 추가 — 목록에서 navigate로 넘겨준 params를 useRoute로 받아 화면에 보여준다
import { ScrollView, View, Text, Image, StyleSheet } from 'react-native';
import { useRoute } from '@react-navigation/native';

function Profile() {
  // 보낼 때: navigation.navigate('Profile', { title, lecture })
  // 받을 때: useRoute()로 route를 꺼내 route.params를 읽는다
  const route = useRoute<any>();
  const { title, lecture } = (route.params ?? {}) as {
    title?: string;
    lecture?: string;
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      {title ? (
        <View style={styles.paramBox}>
          <Text style={styles.paramLabel}>params로 전달받은 값</Text>
          <Text style={styles.paramText}>
            {lecture} · {title}
          </Text>
        </View>
      ) : null}

      <Image
        style={styles.avatar}
        source={{ uri: 'https://i.pravatar.cc/200' }}
      />
      <Text style={styles.name}>전재용</Text>
      <Text style={styles.job}>프론트엔드 개발자</Text>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>소개</Text>
        <Text style={styles.cardText}>
          React로 웹을 배우고, 이제 React Native로 앱을 만들고 있습니다.
        </Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>관심 분야</Text>
        <Text style={styles.cardText}>UI 디자인 · 모바일 앱 · 사용자 경험</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: '#f2f2f2' },
  container: { alignItems: 'center', padding: 24 },
  paramBox: {
    width: '100%',
    backgroundColor: '#eaf2ff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
  },
  paramLabel: { fontSize: 12, color: '#666666', marginBottom: 4 },
  paramText: { fontSize: 15, fontWeight: 'bold' },
  avatar: { width: 120, height: 120, borderRadius: 60, marginBottom: 16 },
  name: { fontSize: 24, fontWeight: 'bold' },
  job: { fontSize: 16, color: '#666666', marginBottom: 24 },
  card: {
    width: '100%',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  cardTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 8 },
  cardText: { fontSize: 15, color: '#444444', lineHeight: 22 },
});

export default Profile;
