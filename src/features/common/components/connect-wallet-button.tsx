import { useWalletChainQuery } from "../hooks/useWalletQueries";
import ChainIcon from "./chain-icon";

export default function ConnectWalletButton() {
  const { data: walletChain, isLoading } = useWalletChainQuery();

  return (
    <button
      className="flex flex-row items-center px-4 py-2 border border-lime-500 dark:border-lime-600 rounded-lg text-lime-600 dark:text-lime-600 hover:bg-gray-100 dark:hover:bg-zinc-800"
      onClick={() => {
        // Handle wallet connection
      }}
    >
      <ChainIcon
        size={20}
        chainName={walletChain || ""}
        className="dark:fill-gray-300 fill-gray-500 w-4 h-4"
      />
      <span className="ml-2 text-sm">
        {isLoading ? "Loading..." : walletChain ? `Connected: ${walletChain}` : "Connect Wallet"}
      </span>
      <svg className="dark:stroke-gray-300 stroke-gray-500 ml-2" width="10" height="20" viewBox="0 0 10 24">
        <path d="M9 1L1 9" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M1 1L9 9" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </button>
  );
}
