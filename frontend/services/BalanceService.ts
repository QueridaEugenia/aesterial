import { Horizon } from "@stellar/stellar-sdk";
import { stellarConfig } from "@/constants/stellar";

export class BalanceService {
  private readonly horizon = new Horizon.Server(
    stellarConfig.network === "mainnet"
      ? "https://horizon.stellar.org"
      : "https://horizon-testnet.stellar.org",
  );

  async getNativeBalance(address: string): Promise<string> {
    const account = await this.horizon.loadAccount(address);

    const nativeBalance = account.balances.find(
      (balance) => balance.asset_type === "native",
    );

    if (!nativeBalance) {
      throw new Error("Native XLM balance not found");
    }

    return nativeBalance.balance;
  }
}
