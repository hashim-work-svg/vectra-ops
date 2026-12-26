import { useTranslations } from "@/i18n";

export default function SidebarWidget() {
  const t = useTranslations("sidebar.widget");

  return (
    <div className="mx-auto rounded-2xl bg-gray-50 px-4 py-5 text-center dark:bg-white/3">
      <h3 className="mb-1.5 font-semibold text-gray-900 dark:text-white">
        {t("title")}
      </h3>
      <p className="mb-4 text-xs leading-relaxed text-gray-500 dark:text-gray-400">
        {t("description")}
      </p>
      <a
        href="https://github.com/hashim-work-svg/vectra-ops"
        target="_blank"
        rel="noreferrer"
        className="flex items-center justify-center rounded-lg bg-brand-500 px-3 py-2.5 text-sm font-medium text-white hover:bg-brand-600"
      >
        {t("purchaseNow")}
      </a>
      <p className="mt-3 text-[11px] text-gray-400 dark:text-gray-500">
        MIT · Based on{" "}
        <a
          href="https://github.com/TailAdmin/free-react-tailwind-admin-dashboard"
          target="_blank"
          rel="noreferrer"
          className="underline hover:text-gray-600 dark:hover:text-gray-300"
        >
          TailAdmin
        </a>
      </p>
    </div>
  );
}
