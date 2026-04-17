import { ReactNode } from "react";

const variants = {
  primary:
    "flex flex-row items-center px-4 py-2 border-0 border-lime-500 dark:border-lime-600 bg-transparent text-lime-600 dark:text-lime-600 dark:hover:bg-zinc-800 hover:bg-gray-200 text-sm space-x-2",
  secondary:
    "flex flex-row items-center px-4 py-2 border-0 border-gray-200 dark:border-stone-500 bg-transparent text-gray-600 dark:text-gray-300 dark:hover:bg-zinc-800 hover:bg-gray-200 text-sm space-x-2",
  iconConnect:
    "flex flex-row items-center px-4 py-2 border-0 border-lime-500 dark:border-lime-600 bg-transparent text-lime-600 dark:text-lime-600 dark:hover:bg-zinc-800 hover:bg-gray-200 text-sm space-x-2",
  iconDisconnect:
    "flex flex-row items-center px-4 py-2 border-0 border-gray-300 dark:border-stone-500 bg-transparent text-gray-600 dark:text-gray-300 dark:hover:bg-zinc-800 hover:bg-gray-200 text-sm space-x-2",
};

export default function Button({
  children,
  type,
  onClick,
  className = "",
}: {
  children: ReactNode;
  type: keyof typeof variants;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button
      className={`${variants[type]} ${className}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
