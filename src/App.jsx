import "./App.css";
import MainLayout from "./layouts/MainLayout";
import DashboardPage from "./pages/DashboardPage";
import { SheetProvider } from "./context/SheetContext";

function App() {
  return (
    <SheetProvider>
      <MainLayout>
        <DashboardPage />
      </MainLayout>
    </SheetProvider>
  );
}

export default App;
