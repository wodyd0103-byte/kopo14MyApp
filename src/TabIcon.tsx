// 13강 — 탭바 아이콘 컴포넌트
// 탭은 '활성(active)'과 '비활성(inactive)' 두 상태가 있다.
//   활성   = 지금 보고 있는 탭   → focused === true
//   비활성 = 나머지 탭          → focused === false
// Navigation이 tabBarIcon을 부를 때 { focused, color }를 넣어준다.
//   color는 tabBarActiveTintColor / tabBarInactiveTintColor 중
//   현재 상태에 맞는 색이 자동으로 들어온다.
import Icon from 'react-native-vector-icons/Ionicons';

interface TabIconProps {
  name: string; // 아이콘 기본 이름 (예: 'home')
  focused: boolean; // 활성 여부
  color: string; // 활성/비활성에 맞춰 들어오는 색
}

function TabIcon({ name, focused, color }: TabIconProps) {
  // Ionicons는 이름 뒤에 -outline을 붙이면 '속이 빈' 아이콘이 된다.
  //   활성   → home         (꽉 찬 아이콘)
  //   비활성 → home-outline (테두리만)
  const iconName = focused ? name : `${name}-outline`;

  return <Icon name={iconName} size={focused ? 24 : 22} color={color} />;
}

export default TabIcon;
