"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next-nprogress-bar";
import { toast } from "react-hot-toast";
import { Spinner } from "@nextui-org/react";
import { ArrowRightCircleFill } from "react-bootstrap-icons";
import { useMutation } from "@tanstack/react-query";

import { cx } from "@/helpers/cx";
import { hasSession } from "@/lib/session";
import { loginSigapok } from "@/dummy/sigapok-login";

const TOAST_ID = "toast-sign-inexis";

/**
 * @param {{ goTo?: string, isDisabled?: boolean, color?: string }} props
 */
const BtnModule = ({ goTo, isDisabled = false, color = "bg-blue-700" }) => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const hasGapokSession = hasSession("USER_GAPOK");

  const { mutate, isPending } = useMutation({
    mutationKey: ["sigapok"],
    mutationFn: async (body) => await loginSigapok(body),
  });

  const isBusy = isPending || isLoading || isDisabled;

  const handleModule = useCallback(() => {
    if (isBusy || !goTo) return;

    setIsLoading(true);

    if (hasGapokSession) {
      toast.remove(TOAST_ID);
      router.push(goTo);
      return;
    }

    toast.promise(
      new Promise((resolve, reject) => {
        // @ts-ignore
        mutate({
          nip: '123'
        }, {
          onSuccess: (data) => {
            if (!data?.success) {
              setIsLoading(false);
              reject(new Error(data?.message || "Gagal membuka layanan"));
              return;
            }

            resolve(data);
          },
          onError: (error) => {
            setIsLoading(false);
            reject(error);
          },
        });
      }),
      {
        loading: "Connecting to inexis ...",
        success: (data) => {
          setIsLoading(false);
          setTimeout(() => {
            toast.remove(TOAST_ID);
            router.push(goTo);
          }, 1000);

          return `Loginded: ${data?.datauser?.last_login ?? "-"}`;
        },
        error: (error) => error?.message || "Terjadi kesalahan saat membuka layanan",
      },
      {
        id: TOAST_ID,
      }
    );
  }, [goTo, hasGapokSession, isBusy, mutate, router]);

  return (
    <button
      type="button"
      onClick={handleModule}
      disabled={isBusy}
      className={cx(
        "inline-flex w-full items-center justify-center rounded-lg px-3 py-2 text-center text-sm font-medium text-white shadow-lg focus:outline-none focus:ring-4 focus:ring-blue-300 disabled:cursor-not-allowed disabled:opacity-30 dark:focus:ring-blue-800 group",
        color
      )}
    >
      {isPending || isLoading ? (
        <Spinner size="sm" color="default" />
      ) : (
        <div className="flex items-center justify-between gap-x-4">
          Buka Layanan
          <ArrowRightCircleFill className="duration-300 ease-in size-6 group-hover:text-white/70 group-hover:transition-all" />
        </div>
      )}
    </button>
  );
};

export { BtnModule };
