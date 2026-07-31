// 12강 실습⑦ — 정적 목록을 서버 데이터로
// 정적 menu 배열을 지우고 useState + useEffect + fetch로 교체
// 주소는 localhost가 아니라 10.0.2.2 (안드로이드 에뮬레이터가 '내 PC'를 부르는 이름)
import { useState, useEffect } from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';

interface MenuItem {
  id: number;
  name: string;
  price: number;
}

function MenuList() {
  const [menu, setMenu] = useState<MenuItem[]>([]);

  useEffect(() => {
    const loadMenu = async () => {
      try {
        const res = await fetch('http://10.0.2.2:3000/menu');
        const data = await res.json();
        setMenu(data);
      } catch (e) {
        console.log('불러오기 실패', e);
      }
    };
    loadMenu();
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.list}>
      {menu.map(item => (
        <View key={item.id} style={styles.card}>
          <Text style={styles.name}>{item.name}</Text>
          <Text>{item.price}원</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  list: { padding: 16, gap: 12 },
  card: { backgroundColor: '#f2f2f2', borderRadius: 12, padding: 16 },
  name: { fontSize: 16, fontWeight: 'bold', marginBottom: 4 },
});

export default MenuList;
