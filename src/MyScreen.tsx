// 11강 실습② — 나만의 화면 (주제: 가보고 싶은 여행지)
// 완성 기준 4가지
//  ① 전체를 ScrollView로 감싸 실제로 스크롤되게
//  ② 이미지 1개 이상 — width·height 지정해 보이게
//  ③ 내용 카드(View) 2개 이상 — 제목 + 설명 담기
//  ④ 스타일은 StyleSheet.create로 정의
import { ScrollView, View, Text, Image, StyleSheet } from 'react-native';

function MyScreen() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      <Text style={styles.title}>가보고 싶은 여행지</Text>

      <Image
        style={styles.photo}
        source={{ uri: 'https://picsum.photos/id/1018/600/400' }}
      />

      <View style={styles.card}>
        <Text style={styles.cardTitle}>1. 스위스 인터라켄</Text>
        <Text style={styles.cardText}>
          융프라우로 올라가는 산악열차를 타보고 싶다. 만년설과 초원이 한 화면에
          담기는 곳.
        </Text>
      </View>

      <Image
        style={styles.photo}
        source={{ uri: 'https://picsum.photos/id/1036/600/400' }}
      />

      <View style={styles.card}>
        <Text style={styles.cardTitle}>2. 캐나다 밴프</Text>
        <Text style={styles.cardText}>
          호수 색이 사진과 같은지 직접 확인해보고 싶다. 여름에 하이킹 코스를
          걷는 게 목표.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>3. 일본 삿포로</Text>
        <Text style={styles.cardText}>
          눈축제 기간에 맞춰 가고 싶다. 가까워서 제일 먼저 갈 수 있을 것 같은
          곳.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>준비할 것</Text>
        <Text style={styles.cardText}>
          여권 갱신 · 항공권 알림 설정 · 여행 경비 모으기
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: '#f2f2f2' },
  container: { padding: 20 },
  title: { fontSize: 26, fontWeight: 'bold', marginBottom: 20 },
  photo: { width: '100%', height: 180, borderRadius: 12, marginBottom: 12 },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  cardTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 8 },
  cardText: { fontSize: 15, color: '#444444', lineHeight: 22 },
});

export default MyScreen;
