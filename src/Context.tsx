import React, { createContext, useContext, useState } from 'react';

type TestType = {
  name: string;
  setName: React.Dispatch<React.SetStateAction<string>>;
};

export const TestContext = createContext<TestType | null>(null);

export default function TestContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [name, setName] = useState<string>('전재용');

  return (
    <TestContext.Provider value={{ name, setName }}>
      {children}
    </TestContext.Provider>
  );
}

// Provider 밖에서 쓰면 null이 나와 화면이 깨지므로, 여기서 미리 막아준다.
// (이렇게 하면 쓰는 쪽에서 name?.  같은 null 체크를 안 해도 된다)
export const useTestState = () => {
  const context = useContext(TestContext);
  if (!context) {
    throw new Error(
      'useTestState는 TestContextProvider 안에서만 사용할 수 있습니다.',
    );
  }
  return context;
};
