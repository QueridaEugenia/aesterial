"use client";

import {
  getAddress,
  getNetwork,
  isConnected,
  requestAccess,
  signTransaction as freighterSignTransaction,
} from "@stellar/freighter-api";
import type { SignTransaction } from "@stellar/stellar-sdk/contract";
import { stellarConfig } from "@/constants/stellar";
import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

type WalletContextValue = {
  address: string | null;
  network: string | null;
  isConnected: boolean;
  isConnecting: boolean;
  connect: () => Promise<string>;
  disconnect: () => void;
  refresh: () => Promise<void>;
  sign: (xdr: string, networkPassphrase: string) => Promise<string>;
  signTransaction: SignTransaction;
};

const WalletContext = createContext<WalletContextValue | null>(null);

export function WalletProvider({ children }: { children: ReactNode }) {
  const [address, setAddress] = useState<string | null>(null);
  const [network, setNetwork] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);

  const refresh = useCallback(async () => {
    const { isConnected: installed, error } = await isConnected();
    if (error || !installed) return;

    const { address: walletAddress, error: addressError } = await getAddress();
    if (addressError || !walletAddress) return;

    const { network: walletNetwork, error: networkError } = await getNetwork();
    if (networkError) return;

    setAddress(walletAddress);
    setNetwork(walletNetwork);
  }, []);

  useEffect(() => {
    // Freighter state is an external browser source; refresh syncs it once.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void refresh();
  }, [refresh]);

  const connect = useCallback(async () => {
    setIsConnecting(true);
    try {
      const { isConnected: installed, error } = await isConnected();
      if (error || !installed) {
        throw new Error("Freighter extension is not installed");
      }

      const { address: walletAddress, error: accessError } =
        await requestAccess();
      if (accessError || !walletAddress) {
        throw new Error(accessError?.message ?? "Wallet access was rejected");
      }

      const { network: walletNetwork, error: networkError } =
        await getNetwork();
      if (networkError) throw new Error(networkError.message);

      setAddress(walletAddress);
      setNetwork(walletNetwork);
      return walletAddress;
    } finally {
      setIsConnecting(false);
    }
  }, []);

  const disconnect = useCallback(() => {
    setAddress(null);
    setNetwork(null);
  }, []);

  const signTransaction = useCallback<SignTransaction>(
    async (xdr, opts) => {
      if (!address) {
        throw new Error("Wallet not connected");
      }

      const requestedPassphrase =
        opts?.networkPassphrase ?? stellarConfig.networkPassphrase;

      if (requestedPassphrase !== stellarConfig.networkPassphrase) {
        throw new Error(
          "Transaction network does not match the application's configured network.",
        );
      }

      const {
        network: currentNetwork,
        networkPassphrase: currentPassphrase,
        error: networkError,
      } = await getNetwork();

      if (networkError) {
        throw new Error(networkError.message);
      }

      if (currentPassphrase !== stellarConfig.networkPassphrase) {
        const expectedNetwork =
          stellarConfig.network === "mainnet" ? "Public Network" : "Test Net";

        throw new Error(
          `Freighter is connected to ${currentNetwork}. Switch to ${expectedNetwork} before signing.`,
        );
      }

      const requestedAddress = opts?.address ?? address;

      if (requestedAddress !== address) {
        throw new Error(
          "Requested signer does not match the connected wallet.",
        );
      }

      const result = await freighterSignTransaction(xdr, {
        networkPassphrase: stellarConfig.networkPassphrase,
        address,
      });

      if (result.error || !result.signedTxXdr) {
        throw new Error(
          result.error?.message ?? "Transaction signing failed",
        );
      }

      return {
        signedTxXdr: result.signedTxXdr,
        signerAddress: result.signerAddress,
      };
    },
    [address],
  );

  const sign = useCallback(
    async (xdr: string, networkPassphrase: string) => {
      const result = await signTransaction(xdr, {
        networkPassphrase,
        address: address ?? undefined,
      });

      return result.signedTxXdr;
    },
    [address, signTransaction],
  );

  const value = useMemo(
    () => ({
      address,
      network,
      isConnected: Boolean(address),
      isConnecting,
      connect,
      disconnect,
      refresh,
      sign,
      signTransaction,
    }),
    [address, connect, disconnect, isConnecting, network, refresh, sign, signTransaction],
  );

  return (
    <WalletContext.Provider value={value}>{children}</WalletContext.Provider>
  );
}

export function useWalletContext() {
  const value = useContext(WalletContext);
  if (!value) {
    throw new Error("useWalletContext must be used inside WalletProvider");
  }
  return value;
}
