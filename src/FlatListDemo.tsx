// 12강 실습③ — FlatList 목록
// map과 달리 '화면에 보이는 항목만' 그린다. 필수 props 3가지: data · renderItem · keyExtractor
import { View, Text, FlatList, StyleSheet } from 'react-native';

const menu = [
  { id: 1, name: '아메리카노', price: 4500 },
  { id: 2, name: '카페라떼', price: 5000 },
  { id: 3, name: '바닐라라떼', price: 5500 },
];

export default function FlatListDemo() {
  return (
    <FlatList
      data={menu}
      keyExtractor={item => String(item.id)}
      contentContainerStyle={{ padding: 16, gap: 12 }}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Text style={styles.name}>{item.name}</Text>
          <Text>{item.price}원</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#f2f2f2', borderRadius: 12, padding: 16 },
  name: { fontSize: 16, fontWeight: 'bold', marginBottom: 4 },
});
