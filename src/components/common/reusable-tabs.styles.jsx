// export const tabsStyles = {
//   root: {
//     width: "100%",
//     backgroundColor: "#fff",
//   },
//   tabPanel: {
//     padding: "16px",
//   },
// };
import ReusableTabs from "./components/common/ReusableTabs";
import { Home, Settings, Info } from "@mui/icons-material";

function App() {
  const tabsData = [
    { label: "Home", content: "This is Home content", icon: <Home /> },
    {
      label: "Settings",
      content: "This is Settings content",
      icon: <Settings />,
    },
    { label: "About", content: "This is About content", icon: <Info /> },
  ];

  return <ReusableTabs tabs={tabsData} />;
}

export default App;
