
"use client";

import { IoClose } from "react-icons/io5";

function LogoutModal({ dialogRef, onConfirm }) {
  const handleClose = () => {
    dialogRef.current?.close();
  };

  return (
    <dialog
      ref={dialogRef}
      dir="rtl"
      aria-labelledby="logout-title"
      aria-describedby="logout-description"
      className="m-auto w-[90vw] max-w-[360px] rounded-[16px] bg-white p-6 text-center shadow-xl backdrop:bg-black/40"
    >
      <button
        type="button"
        onClick={handleClose}
        aria-label="بستن"
        className="absolute left-3 top-3 flex h-11 w-11 items-center justify-center text-gray-500 cursor-pointer"
      >
        <IoClose size={22} />
      </button>

      <h2
        id="logout-title"
        className="mt-7 mb-4 text-[20px] font-bold"
      >
        خروج از حساب کاربری
      </h2>

      <p
        id="logout-description"
        className="mb-6 text-[14px] leading-7 text-[#595959]"
      >
        آیا از خروج از حساب کاربری خود مطمئن هستید؟
      </p>

      <div className="flex gap-3">
        <button
          type="button"
          onClick={handleClose}
          className="flex-1 h-[45px] rounded-[8px] bg-[#28A745] text-white text-[14px] cursor-pointer"
        >
          انصراف
        </button>

        <button
          type="button"
          onClick={onConfirm}
          className="flex-1 h-[45px] rounded-[8px] border border-[#D40000] text-[#D40000] text-[14px] cursor-pointer"
        >
          خروج
        </button>
      </div>
    </dialog>
  );
}

export default LogoutModal;
