import SideNavigation from "../_components/SideNavigation";

export default function Layout({ children }) {
  return (
    <div className="grid grid-cols-[16rem_1fr] max-sm:grid-cols-[4rem_1fr] h-full gap-12 max-sm:gap-6">
      <SideNavigation />
      <div className="py-1">{children}</div>
    </div>
  );
}
