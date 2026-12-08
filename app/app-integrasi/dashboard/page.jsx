import { CardModule } from "@/components/cards/card-module";

import { encrypt } from "@/helpers/encrypt";
import { getSessionServer } from "@/app/app-module/server-session";
import { SparklesIcon } from "@heroicons/react/24/solid";

export const metadata = {
  title: "Dashboard | SILKa - INEXIS",
};

export default async function Page() {
  const getProfile = await getSessionServer("USER_SILKA");
  const { level = "", nip = "" } = getProfile?.data ?? {};

  const modules =
    level === "PNS"
      ? [
          {
            title: "Peremajaan Data",
            icon: "PersonVcard",
            path: `/app-module/pegawai/peremajaan/${encrypt(nip, "bkpsdm")}`,
            color: "bg-blue-400",
            bgIconColor: "bg-blue-100/50 dark:bg-blue-100/30",
            description: "Pencarian data ASN SILKa meggunakan NIP atau Nama",
          },
          {
            title: "Kirim TPP",
            icon: "WalletFill",
            iconColor: "text-green-600",
            path: "/app-integrasi/approval-tpp",
            color: "bg-blue-400",
            bgIconColor: "bg-blue-100/50 dark:bg-blue-100/30",
            description: "Pencarian data ASN SILKa meggunakan NIP atau Nama",
          },
          {
            title: "Kirim KGB",
            icon: "Cash",
            iconColor: "text-red-600",
            path: `/app-module/pegawai/kgb/${encrypt(nip, "bkpsdm")}`,
            color: "bg-blue-400",
            bgIconColor: "bg-blue-100/50 dark:bg-blue-100/30",
            description: "Pencarian data ASN SILKa meggunakan NIP atau Nama",
          },
          {
            title: "Kirim KP",
            icon: "Stars",
            iconColor: "text-amber-300",
            path: `/app-module/pegawai/pangkat/${encrypt(nip, "bkpsdm")}`,
            color: "bg-blue-400",
            bgIconColor: "bg-blue-100/50 dark:bg-blue-100/30",
            description: "Pencarian data ASN SILKa meggunakan NIP atau Nama",
          },
        ]
      : [
          {
            title: "Cari ASN",
            icon: "Search",
            iconColor: "text-blue-400 dark:text-blue-200",
            path: "/app-integrasi/cariasn",
            color: "bg-blue-400",
            bgIconColor: "bg-blue-100/50 dark:bg-blue-100/30",
            description: "Pencarian data ASN SILKa meggunakan NIP atau Nama",
          },
          {
            title: "Nominatif PNS",
            icon: "PersonVcard",
            iconColor: "text-green-400 dark:text-green-200",
            path: "/app-module/pegawai",
            color: "bg-green-500",
            bgIconColor: "bg-green-100/50 dark:bg-green-100/30",
            description: "Kelola data nominatif PNS yang terintegrasi dengan SILKa",
          },
          {
            title: "Nominatif PPPK",
            icon: "Postcard",
            iconColor: "text-purple-400 dark:text-purple-200",
            path: "/app-module/pppk",
            color: "bg-purple-400",
            bgIconColor: "bg-purple-100/50 dark:bg-purple-100/30",
            description: "Kelola data nominatif PPPK yang terintegrasi dengan SILKa",
          },
          {
            title: "Tanya AI !",
            icon: "Stars",
            iconColor: "text-orange-400 dark:text-orange-50",
            path: "/app-integrasi/generative-ai",
            color: "bg-orange-400",
            bgIconColor: "bg-orange-100/50 dark:bg-orange-100/30",
            description: "Tanya seputar kepegawaian dengan bantuan AI yang cerdas",
          },
        ];

  return (
    <div className="w-full">
      <div className="mt-4 inline-flex min-h-[380px] w-full flex-col items-start justify-start rounded-lg bg-[url('/bg-dashboard-kantor.png')] bg-cover bg-bottom bg-no-repeat p-6 shadow-none 2xl:min-h-[420px]">
        <div className="inline-flex flex-col items-start justify-start mt-6 ml-8 gap-y-4 2xl:mt-10">
          <span className="text-lg font-medium text-blue-700">Selamat Datang, {level}</span>
          <h1 className="text-4xl font-bold text-black">Pilih Layanan Integrasi</h1>
          <p className="text-gray-600">
            Akses layanan kepegawaian terintegrasi dengan SILKa dalam satu portal.
          </p>
        </div>
      </div>

      <section className="grid grid-flow-row grid-cols-1 mx-2 -mt-24 group gap-x-2 gap-y-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {modules.map((module) => (
          <CardModule key={module.title} {...module} />
        ))}
      </section>

      <footer className="p-6 mx-2 mt-6 text-sm text-gray-400 bg-white rounded-lg shadow-lg dark:bg-slate-600 dark:text-gray-300">
         2024 &copy; SILKa INEXIS | BKPSDM Kab. Balangan
      </footer>
    </div>
  );
}
