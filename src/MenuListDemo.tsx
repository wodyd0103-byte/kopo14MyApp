// 12강 실습② — 카드 목록 (배열을 map으로)
import { ScrollView, View, Text, StyleSheet } from 'react-native';

const menu = [
  { id: 1, name: '아메리카노', price: 4000 },
  { id: 2, name: '카페라떼', price: 4500 },
  { id: 3, name: '딸기라떼', price: 5000 },
];

function MenuListDemo() {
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

export default MenuListDemo;
