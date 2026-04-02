import { mockTransactions } from "../data/mockTransactions";

export function fetchMockTransactions() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockTransactions);
    }, 900);
  });
}