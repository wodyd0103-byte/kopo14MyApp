// // 화면마다 별도 컴포넌트 파일을 만들고, App.tsx는 보여줄 화면만 골라 import 한다.
// // 보고 싶은 화면 1개만 주석을 풀고 나머지는 주석 처리한 상태로 둔다.
// //   → import와 return을 '짝으로' 함께 풀어야 한다.
// //   → return은 반드시 1개만! 2개 이상이면 아래쪽은 도달 불가 코드 에러가 난다.
// // (화면 이동 = 내비게이션은 다음 강의 마지막에 배운다. 그 전까지는 이 방식으로 화면 전환)

// // ── 11강 ────────────────────────────────────────────
// // import FirstScreen from './src/FirstScreen';   // ⑤ 첫 화면 수정
// //import Profile from './src/Profile'; // 실습① 프로필 화면
// // import MyScreen from './src/MyScreen';         // 실습② 나만의 화면

// // ── 12강 ────────────────────────────────────────────
// // import FlexDemo from './src/FlexDemo';         // 실습① Flexbox 박스 3개
// // import MenuListDemo from './src/MenuListDemo'; // 실습② 카드 목록 (map)
// // import FlatListDemo from './src/FlatListDemo'; // 실습③ FlatList 목록
// // import GreetingDemo from './src/GreetingDemo'; // 실습④ 입력·버튼·상태
// //import Login from './src/Login'; // 실습⑤ 로그인 화면
// //import Inquiry from './src/Inquiry'; // 실습⑥ 문의 폼
// //import MenuList from './src/MenuList'; // 실습⑦ 서버 데이터 (json-server 먼저 실행)
// //import RefDemo from './src/RefDemo';           // useRef — 포커스 제어
// import { View } from 'react-native';
// import TestContextProvider from './src/Context';
// import Test from './src/Test';
// import Test2 from './src/Test2';
// import Modal from './src/Modal';

// function App() {
//   // ▼ 아래 return 중 딱 하나만 주석을 푼다 (나머지는 주석 유지)
//   //return <Profile />;
//   // return <FirstScreen />;
//   // return <MyScreen />;
//   // return <FlexDemo />;
//   // return <MenuListDemo />;
//   // return <FlatListDemo />;
//   // return <GreetingDemo />;
//   //return <Login />;
//   //return <Inquiry />;
//   //return <MenuList />;
//   // return <RefDemo />;
//   // Context 실습 — Provider로 감싸야 안쪽에서 useTestState()를 쓸 수 있다
//   return (
//     <TestContextProvider>
//       <View style={{ flex: 1 }}>
//         <Test />
//         <Test2 />
//         <Modal />
//       </View>
//     </TestContextProvider>
//   );
// }

// export default App;

import React from 'react';
import { StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import {
  createMaterialTopTabNavigator,
  MaterialTopTabBarProps,
} from '@react-navigation/material-top-tabs';
import Icon from 'react-native-vector-icons/Ionicons';

//── 화면 import ───────────────────────────
import TestContextProvider from './src/Context';
import TabBar from './src/TabBar';
import PracticeList from './src/PracticeList';
import FirstScreen from './src/FirstScreen';
import Profile from './src/Profile';
import MyScreen from './src/MyScreen';
import FlexDemo from './src/FlexDemo';
import MenuListDemo from './src/MenuListDemo';
import FlatListDemo from './src/FlatListDemo';
import GreetingDemo from './src/GreetingDemo';
import Login from './src/Login';
import Inquiry from './src/Inquiry';
import MenuList from './src/MenuList';
import RefDemo from './src/RefDemo';
import Test from './src/Test';
import Test2 from './src/Test2';
import Modal from './src/Modal';

const Stack = createStackNavigator();
const Tab = createMaterialTopTabNavigator();

// 헤더 오른쪽에 넣을 아이콘 — 컴포넌트로 빼두면 렌더할 때마다 새로 만들지 않는다
function HeaderIcon() {
  return (
    <Icon
      name="information-circle-outline"
      size={22}
      color="#ffffff"
      style={styles.headerIcon}
    />
  );
}

// navigate로 넘어온 params.title을 헤더 제목으로 보여준다 (없으면 화면 이름)
const titleFromParams = ({ route }: any) => ({
  title: route.params?.title ?? route.name,
});

// 탭바를 직접 만든 TabBar 컴포넌트로 갈아끼운다
// (아이콘은 TabBar 안에서 TabIcon으로 그린다)
const renderTabBar = (props: MaterialTopTabBarProps) => <TabBar {...props} />;

// Stack Navigator — 첫 화면은 실습 목록, 거기서 navigate로 각 화면에 들어간다
function MainStack() {
  return (
    <Stack.Navigator
      initialRouteName="PracticeList"
      screenOptions={{
        headerTitleAlign: 'center', // 헤더 제목 가운데 정렬 (안드로이드 기본은 왼쪽)
        headerRight: HeaderIcon, // 헤더 오른쪽 아이콘
        headerStyle: { backgroundColor: '#4a90e2' }, // 헤더 배경색
        headerTintColor: '#ffffff', // 뒤로가기 화살표 + 제목 글자색
        headerTitleStyle: { fontWeight: 'bold' }, // 제목 글꼴
      }}
    >
      <Stack.Screen
        name="PracticeList"
        component={PracticeList}
        options={{ title: '실습 목록' }}
      />
      <Stack.Screen
        name="FirstScreen"
        component={FirstScreen}
        options={titleFromParams}
      />
      <Stack.Screen
        name="Profile"
        component={Profile}
        options={titleFromParams}
      />
      <Stack.Screen
        name="MyScreen"
        component={MyScreen}
        options={titleFromParams}
      />
      <Stack.Screen
        name="FlexDemo"
        component={FlexDemo}
        options={titleFromParams}
      />
      <Stack.Screen
        name="MenuListDemo"
        component={MenuListDemo}
        options={titleFromParams}
      />
      <Stack.Screen
        name="FlatListDemo"
        component={FlatListDemo}
        options={titleFromParams}
      />
      <Stack.Screen
        name="GreetingDemo"
        component={GreetingDemo}
        options={titleFromParams}
      />
      <Stack.Screen name="Login" component={Login} options={titleFromParams} />
      <Stack.Screen
        name="Inquiry"
        component={Inquiry}
        options={titleFromParams}
      />
      <Stack.Screen
        name="MenuList"
        component={MenuList}
        options={titleFromParams}
      />
      <Stack.Screen
        name="RefDemo"
        component={RefDemo}
        options={titleFromParams}
      />
      <Stack.Screen name="Test" component={Test} options={titleFromParams} />
      <Stack.Screen name="Test2" component={Test2} options={titleFromParams} />
      <Stack.Screen name="Modal" component={Modal} options={titleFromParams} />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    // Test·Test2가 useTestState()를 쓰므로 앱 전체를 Provider로 감싼다
    <TestContextProvider>
      <NavigationContainer>
        <Tab.Navigator
          tabBarPosition="bottom"
          tabBar={renderTabBar}
          // 탭바를 직접 그리므로 tabBarActiveTintColor·tabBarIndicatorStyle 같은
          // 기본 탭바 옵션은 더 이상 쓰이지 않는다 (색은 TabBar.tsx에서 정함)
          screenOptions={{ swipeEnabled: false }}
        >
          <Tab.Screen
            name="HomeTab"
            component={MainStack}
            options={{ tabBarLabel: '홈' }}
          />
          <Tab.Screen
            name="MenuTab"
            component={MenuList}
            options={{ tabBarLabel: '메뉴' }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </TestContextProvider>
  );
}

const styles = StyleSheet.create({
  headerIcon: { marginRight: 12 },
});
