import { PageBreadcrumb } from "@/components/shared/page-breadcrumb";
import { PageMeta } from "@/components/shared/page-meta";
import BlankPageContent from "./index";

export default function BlankPage() {
  return (
    <div>
      <PageMeta
        title="React.js Blank Page | Vectra Ops — Operations Analytics & KPI Suite"
        description="This is React.js Blank Page for Vectra Ops — Operations Analytics & KPI Suite"
      />
      <PageBreadcrumb pageTitle="Blank Page" />
      <BlankPageContent />
    </div>
  );
}
