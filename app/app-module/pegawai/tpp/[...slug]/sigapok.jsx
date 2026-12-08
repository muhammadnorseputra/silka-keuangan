"use client";

import { useQuery } from "@tanstack/react-query";
import { ExclamationCircle } from "react-bootstrap-icons";

import { AlertDanger, AlertInfo, AlertSuccess } from "@/components/alert";
import { getTppByNip } from "@/dummy/data-tpp-by-nip";
import { getTppSigapok } from "@/dummy/sigapok-get-tpp";

import { formatRupiahManual } from "@/helpers/cx";
import { polaNIP } from "@/helpers/polanip";
import { ShowProfile } from "@/helpers/profile";
import { terbilangRupiah } from "@/helpers/rupiah";
import { PlaceholderBar } from "@/components/skeleton/placeholder-bar";

export default function RenderGapokServices({ nip, sigapok }) {
  // Query pertama
  const { data: row, isPending: loadingTpp } = useQuery({
    queryKey: ["silka.tpp.nip", nip],
    queryFn: () => getTppByNip(nip),
    enabled: !!nip,
  });

  const periodeTPP =
    row?.data &&
    `${String(row.data.bulan).padStart(2, "0")}${row.data.tahun}`;

  // Query kedua
  const {
    data: sigapokData,
    isPending: loadingSigapok,
    isFetching
  } = useQuery({
    queryKey: ["sigapok.tpp.nip", nip, periodeTPP],
    queryFn: () =>
      getTppSigapok(sigapok.access_token, nip, periodeTPP),
    enabled: !!periodeTPP,
  });

  if (loadingTpp || loadingSigapok || isFetching) {
    return <PlaceholderBar />;
  }

  if (!row || row.status === false) {
    return (
      <ErrorState
        message={row?.message || "Data TPP tidak ditemukan"}
      />
    );
  }

  const {
    success,
    message,
    data,
    exception,
  } = sigapokData || {};

  if (!success || !data?.length) {
    return (
      <ErrorState
        message={message || exception || "Data TPP tidak ditemukan"}
      />
    );
  }

  const lastRow = data[data.length - 1];

  const {
    STATUS_VERIF,
    KET_VERIFIKASI,
    USER_VERIF,
    VERIFIKASI_TIME,
  } = lastRow;

  return (
    <>
      <VerificationAlert
        status={STATUS_VERIF}
        ket={KET_VERIFIKASI}
        user={USER_VERIF}
        time={VERIFIKASI_TIME}
      />

      <InfoItem
        label="NIP"
        value={polaNIP(lastRow.NIP) || "-"}
      />

      <InfoItem
        label="PERIODE TPP"
        value={lastRow.PERIODE_TPP || "-"}
      />

      <div className="inline-flex flex-col sm:flex-row gap-x-6 gap-y-8">
        <div>
          <div className="text-gray-400">JUMLAH KOTOR</div>
          <div className="text-xl font-bold text-gray-600">
            {formatRupiahManual(lastRow.KOTOR || 0)}
          </div>
        </div>

        <div>
          <div className="text-gray-400">TOTAL POTONGAN</div>
          <div className="text-xl font-bold text-red-600">
            {formatRupiahManual(lastRow.JLH_POT || 0)}
          </div>
        </div>
      </div>

      <div>
        <div className="text-gray-400">JUMLAH TPP</div>
        <div className="text-2xl font-bold text-green-600">
          {formatRupiahManual(lastRow.JML_TPP)}
        </div>
      </div>

      <div className="pb-6 border-b border-gray-300 border-dashed">
        <div className="text-gray-400">TERBILANG</div>
        <div className="italic font-bold text-gray-400 uppercase">
          {terbilangRupiah(lastRow.JML_TPP)}
        </div>
      </div>

      <div className="inline-flex flex-col gap-x-8 gap-y-6">
        <div>
          <div className="text-gray-400">DI KIRIM OLEH</div>
          <div className="font-bold">
            <ShowProfile
              jenis="PNS"
              nipnama={lastRow.ADDUSER}
            />
          </div>
        </div>

        <div>
          <div className="text-gray-400">DI KIRIM PADA</div>
          <div className="font-bold">
            {lastRow.ADDTIME || "-"}
          </div>
        </div>
      </div>
    </>
  );
}

function ErrorState({ message }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <ExclamationCircle className="size-8" />
      <p className="text-gray-400">{message}</p>
    </div>
  );
}

function InfoItem({ label, value }) {
  return (
    <div>
      <div className="text-gray-400">{label}</div>
      <div className="font-bold">{value}</div>
    </div>
  );
}

function VerificationAlert({
  status,
  ket,
  user,
  time,
}) {
  if (status === "1") {
    return (
      <AlertSuccess title="Status Verifikasi (Disetujui)">
        {ket} oleh {user} pada {time}
      </AlertSuccess>
    );
  }

  if (status === "2") {
    return (
      <AlertDanger
        title="Status Verifikasi (Ditolak)"
        message={`oleh ${user} pada ${time}, keterangan : ${ket}`}
      />
    );
  }

  return (
    <AlertInfo title="Status Verifikasi">
      Menunggu Verifikasi Badan Keuangan Daerah.
    </AlertInfo>
  );
}