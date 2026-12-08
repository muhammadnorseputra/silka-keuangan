import {
  ChartBarIcon,
  BookmarkIcon,
  CalendarDaysIcon,
  MinusCircleIcon,
  CheckCircleIcon,
  CheckBadgeIcon,
  CalculatorIcon,
  BriefcaseIcon,
  Cog6ToothIcon,
  StarIcon,
  DocumentMinusIcon,
  ShieldCheckIcon,
  BuildingOffice2Icon,
} from "@heroicons/react/24/solid";
import { Accordion, AccordionItem } from "@nextui-org/react";
import { formatRupiahManual, formatRupiahManualVersiDesember } from "@/helpers/cx";
import { terbilangRupiah } from "@/helpers/rupiah";

/**
 * @param {{
 *   icon: React.ComponentType<React.SVGProps<SVGSVGElement>>,
 *   iconClassName?: string,
 *   badgeClassName?: string,
 *   containerClassName?: string,
 *   valueClassName?: string,
 *   label?: string,
 *   value?: string | number,
 *   valueSize?: string,
 * }} props
 */
function InfoCard({
  icon: Icon,
  iconClassName = "",
  badgeClassName = "",
  containerClassName = "",
  valueClassName = "",
  label = "",
  value = "-",
  valueSize = "text-sm",
}) {
  return (
    <div className={`inline-flex flex-1 items-center justify-start gap-x-3 rounded-lg border px-2 py-3 ${containerClassName}`}>
      <div className={`rounded-full p-2 ${badgeClassName}`}>
        <Icon className={`size-5 ${iconClassName}`} />
      </div>
      <div className="inline-flex flex-col min-w-0">
        <div className="text-xs text-gray-400">{label}</div>
        <div className={`font-semibold ${valueSize} ${valueClassName}`}>
          {value ?? "-"}
        </div>
      </div>
    </div>
  );
}

/**
 * @param {{ data?: Record<string, any> }} props
 */
export default function DetailKalkulasi({ data = {} }) {
  const {
    tpp_diterima = 0,
    bulan = "",
    basic_bk = 0,
    basic_pk = 0,
    basic_kk = 0,
    basic_kp = 0,
    jml_pph = 0,
    jml_iwp = 0,
    jml_bpjs = 0,
    jml_pot = 0,
    total_kotor = 0,
  } = data;

  /**
   * @param {any} value
   * @param {(value: any) => string | number | null | undefined} [formatter]
   */
  const formatAmount = (value, formatter = formatRupiahManual) => formatter(value) ?? "-";

  const summaryCards = [
    {
      label: "JUMLAH KOTOR",
      value: formatAmount(total_kotor),
      icon: CalendarDaysIcon,
      iconClassName: "text-blue-600",
      badgeClassName: "bg-blue-100",
      containerClassName: "border-blue-100 bg-blue-50",
      valueClassName: "text-gray-600",
      valueSize: "text-lg",
    },
    {
      label: "TOTAL POTONGAN",
      value: formatAmount(jml_pot),
      icon: MinusCircleIcon,
      iconClassName: "text-red-600",
      badgeClassName: "bg-red-100",
      containerClassName: "border-red-100 bg-red-50",
      valueClassName: "text-red-600",
      valueSize: "text-lg",
    },
    {
      label: "TAKE HOME PAY",
      value: formatAmount(tpp_diterima),
      icon: CheckCircleIcon,
      iconClassName: "text-green-500",
      badgeClassName: "bg-green-100",
      containerClassName: "border-green-100 bg-green-50",
      valueClassName: "text-green-500",
      valueSize: "text-lg",
    },
  ];

  const detailCards = [
    {
      label: "BEBAN KERJA",
      value: formatAmount(basic_bk),
      icon: BriefcaseIcon,
      iconClassName: "text-blue-500",
      badgeClassName: "bg-blue-100",
      containerClassName: "bg-gray-50",
    },
    {
      label: "PRESTASI KERJA",
      value: formatAmount(basic_pk),
      icon: BookmarkIcon,
      iconClassName: "text-purple-500",
      badgeClassName: "bg-purple-100",
      containerClassName: "bg-gray-50",
    },
    {
      label: "KONDISI KERJA",
      value: formatAmount(basic_kk),
      icon: Cog6ToothIcon,
      iconClassName: "text-green-500",
      badgeClassName: "bg-green-100",
      containerClassName: "bg-gray-50",
    },
    {
      label: "KELANGKAAN PROFESI",
      value: formatAmount(basic_kp),
      icon: StarIcon,
      iconClassName: "text-amber-500",
      badgeClassName: "bg-amber-100",
    },
    {
      label: "POT. PPH21",
      value: formatAmount(jml_pph, (value) => formatRupiahManualVersiDesember(value, bulan)),
      icon: DocumentMinusIcon,
      iconClassName: "text-cyan-500",
      badgeClassName: "bg-cyan-100",
    },
    {
      label: "POT. BPJS",
      value: formatAmount(jml_bpjs),
      icon: ShieldCheckIcon,
      iconClassName: "text-pink-500",
      badgeClassName: "bg-pink-100",
    },
    {
      label: "POT. IWP",
      value: formatAmount(jml_iwp),
      icon: BuildingOffice2Icon,
      iconClassName: "text-lime-500",
      badgeClassName: "bg-lime-100",
    },
  ];

  return (
    <Accordion variant="light" defaultExpandedKeys={["1", "2"]} selectionMode="multiple">
      <AccordionItem
        key="1"
        aria-label="Accordion 1"
        title="Ringkasan TPP"
        startContent={<ChartBarIcon className="text-blue-600 size-6" />}
      >
        <div className="flex flex-col justify-start gap-x-2 gap-y-8 sm:flex-row">
          {summaryCards.map((card) => (
            <InfoCard key={card.label} {...card} />
          ))}
        </div>

        <div className="flex items-center justify-start w-full px-4 py-5 my-4 rounded-lg gap-x-4 border-amber-100 bg-amber-50">
          <div className="p-2 rounded-full bg-amber-100">
            <CheckBadgeIcon className="size-5 text-amber-600" />
          </div>
          <div className="inline-flex flex-col">
            <div className="text-xs text-gray-400">TERBILANG</div>
            <div className="text-sm italic text-black capitalize">
              {terbilangRupiah(tpp_diterima) ?? "-"}
            </div>
          </div>
        </div>
      </AccordionItem>

      <AccordionItem
        key="2"
        aria-label="Accordion 2"
        title="Detail Kalkulasi TPP"
        startContent={<CalculatorIcon className="text-blue-600 size-6" />}
      >
        <div className="flex flex-col justify-start gap-x-2 gap-y-2 sm:flex-row">
          {detailCards.slice(0, 3).map((card) => (
            <InfoCard key={card.label} {...card} />
          ))}
        </div>

        <div className="flex flex-col justify-start mt-2 gap-x-2 gap-y-2 sm:flex-row">
          {detailCards.slice(3).map((card) => (
            <InfoCard key={card.label} {...card} />
          ))}
        </div>
      </AccordionItem>
    </Accordion>
  );
}