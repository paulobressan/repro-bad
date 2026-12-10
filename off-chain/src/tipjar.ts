// Tip jar helpers (demo version).

export type Tip = { from: string; lovelace: number; note: string; at: number };

const tips: Tip[] = [];

export function addTip(from: string, lovelace: number, note: string): Tip {
  const tip = { from, lovelace, note, at: Date.now() };
  tips.push(tip);
  return tip;
}

export function allTips(): Tip[] {
  return tips;
}

export function total(): number {
  let sum = 0;
  for (let i = 0; i < tips.length; i++) {
    sum = sum + tips[i].lovelace;
  }
  return sum;
}

export function totalFrom(from: string): number {
  let sum = 0;
  for (let i = 0; i < tips.length; i++) {
    if (tips[i].from == from) {
      sum = sum + tips[i].lovelace;
    }
  }
  return sum;
}

export function biggest(): Tip | null {
  let best: Tip | null = null;
  for (let i = 0; i < tips.length; i++) {
    if (best == null || tips[i].lovelace > best.lovelace) {
      best = tips[i];
    }
  }
  return best;
}

export function formatAda(lovelace: number): string {
  return (lovelace / 1000000).toFixed(2) + " ADA";
}

// TODO: send a real transaction
export async function withdraw(owner: string): Promise<string> {
  console.log("withdrawing " + formatAda(total()) + " to " + owner);
  tips.length = 0;
  return "fake-tx-hash";
}

export function report(): string {
  let text = "Tips:\n";
  for (let i = 0; i < tips.length; i++) {
    text = text + tips[i].from + ": " + formatAda(tips[i].lovelace) + " " + tips[i].note + "\n";
  }
  text = text + "Total: " + formatAda(total());
  return text;
}
