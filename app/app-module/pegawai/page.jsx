import { BtnBackNextUi } from "@/components/button/btn-back";
import { BtnProfile } from "@/components/button/btn-profile";
import { TablePegawai } from "@/components/tables/table-pegawai";
import { getPegawaiByUnor } from "@/dummy/data-pegawai-by-unor";
import { dataUnorByRole } from "@/dummy/data-unor-by-role";
import { decrypt } from "@/helpers/encrypt";
import NoInternet from "@/components/errors/NoInternet";
import { Card, CardBody, CardHeader } from "@nextui-org/react";
import { getSessionServer } from "../server-session";

/**
 * @param {{ searchParams?: Record<string, string | undefined> }} props
 */
async function Page({ searchParams }) {
  const silkaSession = await getSessionServer("USER_SILKA");
  const profile = silkaSession?.data ?? {};
  const { unker = "", unker_id = "" } = profile?.pegawai ?? {};
  const { nip = "", level = "" } = profile;

  const selectedUnorId = searchParams?.unor_id
    ? decrypt(searchParams.unor_id, "bkpsdm@6811")
    : unker_id;

  const [unorData, pegawaiData] = await Promise.all([
    dataUnorByRole(nip, level),
    getPegawaiByUnor(selectedUnorId),
  ]);

  return (
    <section>
      <div className="max-w-6xl mx-auto">
        <Card radius="none" shadow="lg" className="h-screen max-h-screen overflow-y-auto">
          <CardHeader className="flex items-start justify-between sm:items-center">
            <div className="inline-flex items-start gap-3 sm:items-center">
              <BtnBackNextUi />
              <div className="flex flex-col">
                <div className="text-xl uppercase">DATA Pegawai</div>
                <div className="pr-5 text-small text-default-500 sm:pr-0">{unker}</div>
              </div>
            </div>
            <BtnProfile profile={silkaSession} />
          </CardHeader>

          <CardBody><Tabel unor={unorData} pegawai={pegawaiData} /></CardBody>
        </Card>
      </div>
    </section>
  );
}

/**
 * @param {{ unor: any, pegawai: any }} props
 */
const Tabel = ({unor, pegawai}) => {
  if (!!unor.status) {
    return <NoInternet message={unor?.message} />;
  }

  return <TablePegawai unors={unor} pegawais={pegawai} />;
};
export default Page;
