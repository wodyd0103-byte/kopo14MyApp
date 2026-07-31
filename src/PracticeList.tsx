// 13강 — 실습 목록(홈) 화면
// 여기서 navigate로 각 실습 화면으로 이동하고, params로 값을 함께 넘긴다.
//   navigation.navigate('화면이름', { 넘길값 })   → 받는 쪽은 useRoute()로 꺼낸다
import {
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';

// 화면 하나의 정보 — screen은 App.tsx의 Stack.Screen name과 철자가 같아야 한다
interface Practice {
  screen: string;
  title: string;
  desc: string;
}

interface Section {
  lecture: string;
  subtitle: string;
  items: Practice[];
}

const SECTIONS: Section[] = [
  {
    lecture: '11강',
    subtitle: 'React Native 기초 — View · Text · Image · StyleSheet',
    items: [
      {
        screen: 'FirstScreen',
        title: '⑤ 첫 화면 수정',
        desc: 'App.tsx 내용을 화면 파일로 옮기기',
      },
      {
        screen: 'Profile',
        title: '실습① 프로필 화면',
        desc: 'ScrollView · Image · 카드 레이아웃',
      },
      {
        screen: 'MyScreen',
        title: '실습② 나만의 화면',
        desc: '가보고 싶은 여행지 — 이미지 + 카드 4개',
      },
    ],
  },
  {
    lecture: '12강',
    subtitle: '스타일링 · 레이아웃 — Flexbox · 목록 · 입력 · fetch',
    items: [
      {
        screen: 'FlexDemo',
        title: '실습① Flexbox',
        desc: '박스 3개를 flex로 나눠 배치',
      },
      {
        screen: 'MenuListDemo',
        title: '실습② 카드 목록',
        desc: '배열을 map으로 돌려 카드 만들기',
      },
      {
        screen: 'FlatListDemo',
        title: '실습③ FlatList',
        desc: '긴 목록을 FlatList로 그리기',
      },
      {
        screen: 'GreetingDemo',
        title: '실습④ 입력 · 상태',
        desc: 'TextInput · 버튼 · useState',
      },
      {
        screen: 'Login',
        title: '실습⑤ 로그인 화면',
        desc: '아이디 · 비밀번호 입력 폼',
      },
      {
        screen: 'Inquiry',
        title: '실습⑥ 문의 폼',
        desc: '여러 입력을 한 화면에서 관리',
      },
      {
        screen: 'MenuList',
        title: '실습⑦ 서버 데이터',
        desc: 'json-server에서 fetch로 받아오기',
      },
      {
        screen: 'RefDemo',
        title: 'useRef',
        desc: '입력창 포커스 직접 제어',
      },
    ],
  },
  {
    lecture: '13강',
    subtitle: '마무리 — Context · 모달 · 아이콘 · Navigation',
    items: [
      {
        screen: 'Test',
        title: 'Context — 값 읽기',
        desc: 'props 없이 useContext로 꺼내 쓰기',
      },
      {
        screen: 'Test2',
        title: 'Context — 값 바꾸기',
        desc: '형제 컴포넌트의 상태를 함께 바꾸기',
      },
      {
        screen: 'Modal',
        title: '모달 · 아이콘',
        desc: 'react-native-modal · vector-icons',
      },
    ],
  },
];

function PracticeList() {
  // useNavigation으로 '이동 도구'를 꺼낸다
  const navigation = useNavigation<any>();

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      {SECTIONS.map(section => (
        <View key={section.lecture} style={styles.section}>
          <View style={styles.sectionHead}>
            <Text style={styles.lecture}>{section.lecture}</Text>
            <Text style={styles.count}>{section.items.length}개</Text>
          </View>
          <Text style={styles.subtitle}>{section.subtitle}</Text>

          {section.items.map(item => (
            <TouchableOpacity
              key={item.screen}
              style={styles.card}
              // params로 제목·강 이름을 함께 넘긴다 → 받는 화면에서 route.params로 꺼냄
              onPress={() =>
                navigation.navigate(item.screen, {
                  title: item.title,
                  lecture: section.lecture,
                })
              }
            >
              <View style={styles.cardBody}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardDesc}>{item.desc}</Text>
              </View>
              <Icon name="chevron-forward" size={20} color="#b0b0b0" />
            </TouchableOpacity>
          ))}
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: '#f2f2f2' },
  container: { padding: 16, paddingBottom: 32 },
  section: { marginBottom: 28 },
  sectionHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  lecture: { fontSize: 22, fontWeight: 'bold' },
  count: { fontSize: 13, color: '#888888' },
  subtitle: { fontSize: 13, color: '#666666', marginBottom: 12 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 10,
  },
  cardBody: { flex: 1 },
  cardTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 4 },
  cardDesc: { fontSize: 13, color: '#777777' },
});

export default PracticeList;
