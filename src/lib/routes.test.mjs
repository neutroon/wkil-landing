import assert from "node:assert/strict";
import test from "node:test";

import { getPlanCheckoutPath } from "./routes.ts";

// The app reads `plan` from this page's address, for new and signed-in merchants alike, and
// then opens Change plan on it. Another path or parameter name would lose the choice.
test("a paid plan's button opens the app's sign-up with the plan", () => {
  for (const locale of ["ar", "en"]) {
    for (const plan of ["starter", "growth", "scale"]) {
      const url = new URL(getPlanCheckoutPath(locale, plan));

      assert.equal(url.origin, "https://go.wkil.app");
      assert.equal(url.pathname, `/${locale}/auth/signup`);
      assert.deepEqual([...url.searchParams], [["plan", plan]]);
    }
  }
});
