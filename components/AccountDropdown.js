import Link from "next/link";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { setCookie } from "@/core/utils/cookies";
import { toPersianDigits } from "@/core/utils/formatters";
import { useRef } from "react";
import LogoutModal from "./LogoutModal";

function AccountDropdown({ onClose, mobile }) {
  const queryClient = useQueryClient();
  const router = useRouter();
  const dialogRef = useRef(null);

  const handleLogout = () => {
    setCookie("accessToken", "", 0);
    setCookie("refreshToken", "", 0);

    queryClient.removeQueries({ queryKey: ["user-data"] });

    onClose();
    router.replace("/");
  };
  return (
    <div className="w-[157px] h-[114px] absolute left-0 top-full mt-2 bg-white z-10 rounded-[11px] text-[clamp(12px,0.97vw,14px)] text-center shadow-md">
      <ul className="p-[10px]">
        <li className="h-[35px]">{toPersianDigits(mobile)}</li>
        <li className="h-[35px]">
          <Link href="/profile" onClick={onClose}>
            اطلاعات حساب کاربری
          </Link>
        </li>
        <li className="h-[35px]">
          <button
            type="button"
            onClick={() => dialogRef.current?.showModal()}
            className="text-[#D40000]"
          >
            خروج از حساب کاربری
          </button>
        </li>
      </ul>
  <LogoutModal
      dialogRef={dialogRef}
      onConfirm={handleLogout}
  />
    </div>
  );
}

export default AccountDropdown;
