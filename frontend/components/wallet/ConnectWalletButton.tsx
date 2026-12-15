"use client";

import { Button } from "@/components/ui/Button";
import { useWallet } from "@/hooks/useWallet";
import { shortAddress } from "@/utils/format";
import { useEffect, useState } from "react";
import { BalanceService } from "@/services/BalanceService";

export function ConnectWalletButton() {
  const { address, connect, disconnect, isConnecting, isConnected } =
    useWallet();
  const [error, setError] = useState<string | null>(null);
  const [balance, setBalance] = useState<{
    address: string;
    value: string;
  } | null>(null);
  const [balanceErrorAddress, setBalanceErrorAddress] = useState<string | null>(
    null,
  );

  useEffect(() => {
    if (!address) return;

    let cancelled = false;
    const balanceService = new BalanceService();

    balanceService
      .getNativeBalance(address)
      .then((value) => {
        if (!cancelled) {
          setBalance({ address, value });
          setBalanceErrorAddress(null);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setBalanceErrorAddress(address);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [address]);

  const isBalanceLoading =
    Boolean(address) &&
    balance?.address !== address &&
    balanceErrorAddress !== address;

  if (isConnected) {
    return (
      <div className="flex items-center gap-3">
        <span className="rounded-full border border-outline bg-surface-high px-3 py-1 font-mono text-sm text-muted">
          {shortAddress(address)}
        </span>
        <span className="rounded-full border border-outline bg-surface-high px-3 py-1 text-sm text-muted">
          {isBalanceLoading
            ? "Loading balance..."
            : balance?.address === address
              ? `${Number(balance.value).toLocaleString("es-AR", {
                maximumFractionDigits: 7,
              })} XLM`
              : "Balance unavailable"}
        </span>
        <Button variant="secondary" onClick={disconnect}>
          Disconnect
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-end gap-1">
      <Button
        disabled={isConnecting}
        onClick={() => {
          setError(null);
          connect().catch((err: unknown) => {
            setError(
              err instanceof Error ? err.message : "Unable to connect wallet",
            );
          });
        }}
      >
        {isConnecting ? "Connecting..." : "Connect Wallet"}
      </Button>
      {error ? (
        <span className="max-w-[240px] text-right text-xs text-red-300">
          {error}
        </span>
      ) : null}
    </div>
  );
}
