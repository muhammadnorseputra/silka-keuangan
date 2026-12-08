import { BtnBackNextUi } from "@/components/button/btn-back";
import { Card, CardBody, CardHeader, Divider } from "@nextui-org/react";
import { getSessionServer } from "../../../server-session";
import { decrypt } from "@/helpers/encrypt";
import VervalSigapokPegawai from "./sigapok";
import VervalSilkaPegawai from "./silka";
import { ShowProfile } from "@/helpers/profile";
import { BtnRefreshQuery } from "@/components/button/btn-reload";
export const revalidate = 0;

export default async function Page({ params }) {
  const sigapok = await getSessionServer("USER_GAPOK");
  const silkaonline = await getSessionServer("USER_SILKA");

  const NIP = decrypt(params?.slug[0], "bkpsdm");

  return (
    <>
      <div className="max-w-6xl mx-auto">
        <Card
          radius="none"
          shadow="lg"
          className="h-screen max-h-screen my-auto overflow-y-auto"
        >
          <CardHeader className="flex items-center justify-between">
            <div className="inline-flex items-center gap-4">
              <BtnBackNextUi goTo="/app-module/kgb" title="Kembali" />
              <div className="flex flex-col">
                <div className="flex flex-col text-xl">
                  <span className="font-bold uppercase">
                    Verifikasi & Validasi Data Peremajaan
                  </span>
                  <ShowProfile jenis="PNS" nipnama={NIP} />
                </div>
              </div>
            </div>
          </CardHeader>
          <CardBody>
            <div className="flex flex-col items-start justify-between md:flex-row gap-x-6 gap-y-3">
              {/* Get Data Silka */}
              <Card fullWidth  shadow="sm" className="top-0 lg:sticky">
                <CardHeader className="flex items-center justify-between gap-3">
                  <div className="flex flex-col">
                    <p className="text-md">SILKa Online</p>
                    <p className="text-small text-default-500">
                      Data Verifikasi & Validasi Data Peremajaan
                    </p>
                  </div>
                  <BtnRefreshQuery queryKey={["verval.silka.pegawai", NIP]} />
                </CardHeader>
                <Divider />
                <CardBody className="flex flex-col pb-8 gap-y-4">
                  <VervalSilkaPegawai
                    sigapok={sigapok}
                    silka={silkaonline}
                    nip={NIP}
                  />
                </CardBody>
              </Card>
              {/* Get Data Inexis */}
              <Card fullWidth shadow="sm">
                <CardHeader className="flex items-center justify-between gap-3">
                  <div className="flex flex-col">
                    <p className="text-md">Inexis</p>
                    <p className="text-small text-default-500">
                      Data Badan Keuangan Daerah
                    </p>
                  </div>

                  <BtnRefreshQuery queryKey={["verval.sigapok.pegawai", NIP]} />
                </CardHeader>
                <Divider />
                <CardBody className="flex flex-col px-8 py-8 gap-y-4">
                  <VervalSigapokPegawai sigapok={sigapok} nip={NIP} />
                </CardBody>
              </Card>
            </div>
          </CardBody>
        </Card>
      </div>
    </>
  );
}
