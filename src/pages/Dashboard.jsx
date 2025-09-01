import React, { useState } from "react";
import ReusableTabs from "../components/common/ReusableTabs";
import { TabPanel } from "../components/common/reusable-tabs.styles";

const Dashboard = () => {
  const [value, setValue] = useState(0);

  return (
    <div>
      <h2>Dashboard</h2>
      <ReusableTabs
        value={value}
        onChange={setValue}
        tabs={[
          { label: "Overview", content: <TabPanel>Overview Content</TabPanel> },
          {
            label: "Analytics",
            content: <TabPanel>Analytics Content</TabPanel>,
          },
          { label: "Reports", content: <TabPanel>Reports Content</TabPanel> },
        ]}
      />
    </div>
  );
};

export default Dashboard;
