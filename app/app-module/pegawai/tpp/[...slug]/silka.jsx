"use client";

import {
  AlertDanger,
  AlertInfo,
  AlertSuccess,
  AlertWarning,
} from "@/components/alert";
import { BtnKirimTPP } from "@/components/button/btn-tpp-kirim";
import { PlaceholderBar } from "@/components/skeleton/placeholder-bar";
import { getTppByNip } from "@/dummy/data-tpp-by-nip-v2";
import { polaNIP } from "@/helpers/polanip";
import { useSession } from "@/lib/session";
import {
  IdentificationIcon,
  UserIcon,
  BriefcaseIcon,
  CalendarDaysIcon,
} from "@heroicons/react/24/solid";
import { Divider } from "@nextui-org/react";
import { useQuery } from "@tanstack/react-query";
import { ExclamationCircle } from "react-bootstrap-icons";
import DetailKalkulasi from "./silka-detail-kalkulasi";

export default function RenderSilkaService({ nip: NIP, sigapok }) {
  const silka = useSession("USER_SILKA");

  const { data: row, isPending, isFetching } = useQuery({
    queryKey: ["silka.tpp.nip", NIP, silka?.access_token],
    queryFn: () => getTppByNip(NIP, silka?.access_token),
  });

  if (isPending || isFetching) {
    return <PlaceholderBar />;
  }

  if (!row?.status) {
    return (
      <div className="flex flex-col items-center justify-center gap-4">
        <ExclamationCircle className="size-8" />
        <p className="text-gray-400">{row?.message}</p>
      </div>
    );
  }

  const data = row?.data?.[0];

  const {
    nip,
    nama,
    gelar_depan,
    gelar_belakang,
    jabatan,
    tahun,
    bulan,
    fid_status,
    is_sync_simgaji,
    is_peremajaan,
  } = data;

  const canSendTPP =
    is_sync_simgaji !== "1" &&
    fid_status === "4" &&
    !["VERIFIKASI", "ENTRI", null].includes(is_peremajaan);

  return (
    <>
      {/* Alerts */}

      {is_sync_simgaji !== "1" && (
        <AlertInfo title="Informasi">
          TPP belum dikirim, silahkan kirim data
        </AlertInfo>
      )}

      {fid_status === "5" && (
        <AlertSuccess title="Perhatian">
          TPP sudah selesai cetak pada silka online.
        </AlertSuccess>
      )}

      {!["4", "5"].includes(fid_status) && (
        <AlertDanger
          title="Perhatian"
          message="TPP masih dalam proses perhitungan atau belum disetujui."
        />
      )}

      {is_peremajaan === "VERIFIKASI" && (
        <AlertWarning title="Perhatian">
          Peremajaan data belum verifikasi oleh pengelola kepegawaian.
        </AlertWarning>
      )}

      {["ENTRI", null].includes(is_peremajaan) && (
        <AlertWarning
          title="Perhatian"
          message="Data Pegawai belum diremajakan, silahkan melakukan peremajaan data terlebih dahulu"
        />
      )}

      {/* Informasi Pegawai */}

      <div className="flex flex-col border border-gray-200 rounded-lg shadow">
        <div className="flex flex-col sm:flex-row">
          <InfoItem
            icon={<IdentificationIcon className="text-blue-600 size-6" />}
            label="NIP"
            value={polaNIP(nip) || "-"}
          />

          <InfoItem
            icon={<UserIcon className="text-blue-600 size-5" />}
            label="NAMA"
            value={`${gelar_depan ?? ""} ${nama ?? ""} ${
              gelar_belakang ?? ""
            }`}
          />
        </div>

        <div className="px-3 py-4 border-y">
          <InfoItem
            icon={<BriefcaseIcon className="text-blue-600 size-6" />}
            label="JABATAN"
            value={jabatan || "-"}
          />
        </div>

        <div className="flex flex-col sm:flex-row">
          <InfoItem
            icon={<CalendarDaysIcon className="text-blue-600 size-6" />}
            label="BULAN"
            value={bulan || "-"}
          />

          <InfoItem
            icon={<CalendarDaysIcon className="text-blue-600 size-6" />}
            label="TAHUN"
            value={tahun || "-"}
          />
        </div>
      </div>

      <DetailKalkulasi data={data} />

      {canSendTPP && (
        <>
          <Divider />
          <BtnKirimTPP {...sigapok} {...data} silka={silka} />
        </>
      )}
    </>
  );
}

function InfoItem({ icon, label, value }) {
  return (
    <div className="inline-flex items-center flex-1 p-3 gap-x-4">
      <div className="p-2 rounded-lg bg-blue-50">{icon}</div>

      <div className="flex flex-col">
        <div className="text-xs text-gray-400">{label}</div>
        <div className="text-sm font-semibold">{value}</div>
      </div>
    </div>
  );
}