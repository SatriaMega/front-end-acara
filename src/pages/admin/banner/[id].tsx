import DashboardLayout from "@/components/layouts/DashboardLayout";
import DetailBanner from "@/components/views/Admin/DetailBanner";

const AdminDetailBannerAdminPage = () => {
  return (
    <DashboardLayout
      title="Detail Category"
      description="Manage information for this category."
      type="admin"
    >
      <DetailBanner />
    </DashboardLayout>
  );
};

export default AdminDetailBannerAdminPage;
