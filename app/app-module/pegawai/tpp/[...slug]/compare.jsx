"use client";

import { BtnRefreshQuery } from "@/components/button/btn-reload";
import { DocumentCurrencyDollarIcon } from "@heroicons/react/24/outline";
import {
  Card,
  CardBody,
  CardHeader,
  Divider,
  Tab,
  Tabs,
} from "@nextui-org/react";
import RenderSilkaService from "./silka";
import RenderGapokServices from "./sigapok";

/**
 * 
 * @param {{
 *  nip: string,
 *  sigapok: []
 * }} props
 */

const Compare = ({ nip, sigapok }) => {
  return (
    <Tabs
      color="primary"
      radius="full"
      size="lg"
      aria-label="Tabs TPP Pegawai"
      destroyInactiveTabPanel={false}
      classNames={{
        tab: "min-h-12",
      }}
      className="sticky top-0 z-50"
      fullWidth
    >
      {/* Tabs Pribadi */}
      <Tab
        key="personal"
        aria-label="personal"
        title={
          <div className="flex items-center space-x-2">
            <DocumentCurrencyDollarIcon className="size-6" />
            <p className="font-bold">TPP Silka</p>
          </div>
        }
      >
        {/* Get Data Silka */}
        <Card shadow="sm">
          <CardHeader className="flex items-center justify-between gap-3 bg-blue-50">
            <div className="flex flex-col">
              <p className="text-md dark:text-blue-900">SILKa Online</p>
              <p className="text-small text-default-500">
                Data Tambahan Penghasilan Pegawai
              </p>
            </div>
            <BtnRefreshQuery queryKey={["silka.tpp.nip", nip]} />
          </CardHeader>
          <Divider />
          <CardBody className="flex flex-col px-8 py-8 gap-y-4">
            <RenderSilkaService nip={nip} sigapok={sigapok} />
          </CardBody>
        </Card>
      </Tab>
      {/* TAB INEXIS */}
      <Tab
        key="kepegawian"
        aria-label="kepegawaian"
        title={
          <div className="flex items-center space-x-2">
            <DocumentCurrencyDollarIcon className="size-6" />
            <p className="font-bold">TPP Inexis</p>
          </div>
        }
      >
        {/* Get Data Gapok */}
        <Card shadow="sm">
          <CardHeader className="flex items-center justify-between gap-3 bg-amber-50">
            <div className="flex flex-col">
              <p className="text-md dark:text-amber-900">Sigapok</p>
              <p className="text-small text-default-500">
                Data Badan Keuangan Daerah
              </p>
            </div>
            <BtnRefreshQuery queryKey={["sigapok.tpp.nip", nip]} />
          </CardHeader>
          <Divider />
          <CardBody className="flex flex-col px-8 py-8 gap-y-8">
            <RenderGapokServices nip={nip} sigapok={sigapok} />
          </CardBody>
        </Card>
      </Tab>
    </Tabs>
  );
};

export default Compare;
