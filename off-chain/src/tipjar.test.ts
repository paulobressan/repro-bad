import { expect, it } from "vitest";
import { addTip, total } from "./tipjar.js";

it("adds tips", () => {
  addTip("bob", 2000000, "hi");
  expect(total()).toBe(2000000);
});
