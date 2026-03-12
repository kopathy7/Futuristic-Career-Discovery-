import { Outlet } from "react-router";

export function Root() {
  return (
    <div className="dark min-h-screen">
      <Outlet />
    </div>
  );
}
