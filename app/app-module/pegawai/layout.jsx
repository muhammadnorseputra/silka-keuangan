import { redirect } from "next/navigation";
import { hasSessionServer } from "../server-session";

export const metadata = {
  title: "Module Pegawai | SILKa - INEXIS",
};

/**
 * @param {{ children: React.ReactNode, modal?: React.ReactNode }} props
 */
export default async function Layout({ children, modal }) {
  // cek session silka dan inexis
  const isLoginGapok = await hasSessionServer("USER_GAPOK");
  const isLoginSilka = await hasSessionServer("USER_SILKA");
  
  if (!isLoginGapok) {
    return redirect("/app-integrasi/dashboard");
  }

  if (!isLoginSilka) {
    return redirect("/auth");
  }

  return (
    <>
      <div className="w-full h-screen mx-auto bg-blue-50 dark:bg-slate-900">
        {children} {modal}
      </div>
    </>
  );
}
