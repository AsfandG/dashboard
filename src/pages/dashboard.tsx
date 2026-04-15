import { Suspense, lazy } from "react";
import ProgressCard from "../components/dashboard/progress-card";
import DashboardLayout from "../components/layout/dashboard-layout";

const ActivityList = lazy(
  () => import("../components/dashboard/activity-list"),
);
const Leaderboard = lazy(() => import("../components/dashboard/leader-board"));

const DashboardPage = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <ProgressCard />

        <Suspense
          fallback={<div className="p-10 text-white">Loading Dashboard...</div>}
        >
          <div className="grid grid-cols-2 gap-6">
            <div className="">
              <ActivityList />
            </div>

            <Leaderboard />
          </div>
        </Suspense>
      </div>
    </DashboardLayout>
  );
};

export default DashboardPage;
