// 13강 — 탭바를 직접 만든 컴포넌트
// Tab.Navigator에 tabBar={...}로 넘기면 기본 탭바 대신 이게 그려진다.
// props로 받는 재료:
//   props.state.routes  — 탭 목록
//   props.state.index   — 지금 선택된 탭 번호 (활성/비활성 판단)
//   props.descriptors   — 각 탭의 options (tabBarLabel 등)
//   props.navigation    — 탭 이동
import { MaterialTopTabBarProps } from '@react-navigation/material-top-tabs';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import TabIcon from './TabIcon';

const ACTIVE = '#4a90e2'; // 활성(선택된 탭) 색
const INACTIVE = '#9e9e9e'; // 비활성(나머지 탭) 색

// 탭 이름 → 아이콘 이름
const ICONS: Record<string, string> = {
  HomeTab: 'home',
  MenuTab: 'list',
};

export default function TabBar(props: MaterialTopTabBarProps) {
  const routes = props.state.routes;
  const index = props.state.index;

  return (
    <View style={styles.root}>
      {routes.map((r, ri) => {
        // ri(이 탭의 번호)와 index(선택된 탭 번호)가 같으면 활성 탭
        const focused = ri === index;
        const { options } = props.descriptors[r.key];
        const label = (options.tabBarLabel as string) ?? r.name;

        return (
          <TouchableOpacity
            key={r.key}
            style={styles.button}
            onPress={() => props.navigation.navigate(r.name)}
          >
            <TabIcon
              name={ICONS[r.name] ?? 'ellipse'}
              focused={focused}
              color={focused ? ACTIVE : INACTIVE}
            />
            <Text style={[styles.text, focused && styles.active]}>{label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e5e5e5',
  },
  button: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    gap: 2,
  },
  text: { fontSize: 12, color: INACTIVE },
  active: { color: ACTIVE, fontWeight: 'bold' },
});
