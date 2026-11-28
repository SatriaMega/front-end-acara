import DashboardLayout from "@/components/layouts/DashboardLayout";
import DetailCategory from "@/components/views/Admin/DetailCategory";

const AdminDetailCategoryAdminPage = () => {
  return (
    <DashboardLayout
      title="Detail Category"
      description="Manage information for this category."
      type="admin"
    >
      <DetailCategory />
    </DashboardLayout>
  );
};

export default AdminDetailCategoryAdminPage;
