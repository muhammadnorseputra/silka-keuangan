import { BtnBackNextUi } from "@/components/button/btn-back";
import {
  Card,
  CardBody,
  CardHeader,
} from "@nextui-org/react";
import { getSessionServer } from "../../../server-session";
import { ShowProfile } from "@/helpers/profile";
import { decrypt } from "@/helpers/encrypt";
import Compare from "./compare";
import { Suspense } from "react";
import { PlaceholderBar } from "@/components/skeleton/placeholder-bar";

export const revalidate = 0;

export const metadata = {
  title: "Integrasi TPP (Tambahan Penghasilan Pegawai) | SILKa - INEXIS",
};

/**
 * @param {{ params: { slug: string[] } }} props
 */
export default async function Page({ params }) {
  const SIGAPOK = await getSessionServer("USER_GAPOK");
  const NIP = decrypt(params?.slug[0], "bkpsdm");
  return (
    <>
        <div className="max-w-6xl mx-auto">
          <Card
            radius="none"
            className="h-screen max-h-screen my-auto overflow-y-auto"
          >
            <CardHeader className="flex items-center justify-between">
              <div className="inline-flex items-center gap-4">
                <BtnBackNextUi goTo="/app-module/kgb" title="Kembali" />
                <div className="flex flex-col">
                  <div className="flex flex-col text-xl">
                    <span className="font-bold uppercase">
                      Tambahan Penghasilan Pegawai
                    </span>
                    <ShowProfile jenis="PNS" nipnama={NIP} />
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardBody>
              <Suspense fallback={<PlaceholderBar />}>
                <Compare nip={NIP} sigapok={SIGAPOK} />
              </Suspense>
            </CardBody>
          </Card>
        </div>
    </>
  );
}
