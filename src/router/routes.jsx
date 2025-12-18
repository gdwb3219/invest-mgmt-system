// 라우팅 구성을 한 곳에서 관리하기 위한 설정 파일입니다.
// 추후 react-router-dom을 도입하면 이 설정을 그대로 활용할 수 있습니다.

import DashboardPage from "../pages/DashboardPage";

export const routes = [
  {
    path: "/",
    element: <DashboardPage />,
    label: "Dashboard",
  },
];


