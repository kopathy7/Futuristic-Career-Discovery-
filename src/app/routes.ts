import { createBrowserRouter } from "react-router";
import { Root } from "./Root";
import { LoginPage } from "./pages/LoginPage";
import { DomainSelectionPage } from "./pages/DomainSelectionPage";
import { ProfileBuilderPage } from "./pages/ProfileBuilderPage";
import { AnalysisPage } from "./pages/AnalysisPage";
import { RecommendationDashboard } from "./pages/RecommendationDashboard";
import { CareerDetailPage } from "./pages/CareerDetailPage";
import { ChatMentorPage } from "./pages/ChatMentorPage";
import { ProfilePage } from "./pages/ProfilePage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: LoginPage },
      { path: "domain-selection", Component: DomainSelectionPage },
      { path: "profile-builder", Component: ProfileBuilderPage },
      { path: "analysis", Component: AnalysisPage },
      { path: "recommendations", Component: RecommendationDashboard },
      { path: "career/:id", Component: CareerDetailPage },
      { path: "mentor-chat", Component: ChatMentorPage },
      { path: "profile", Component: ProfilePage },
    ],
  },
]);