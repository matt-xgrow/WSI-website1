import assert from "node:assert/strict";
import test from "node:test";
import { isFreshThankYouLead, type ThankYouGuardInput } from "./thank-you-guard.ts";

function memory() {
  const data = new Map<string, string>();
  return {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => {
      data.set(key, value);
    },
  };
}

function view(overrides: Partial<ThankYouGuardInput> = {}): ThankYouGuardInput {
  return {
    pathname: "/thank-you/",
    search: "",
    referrer: "",
    origin: "https://wsicleaning.com",
    now: 1_700_000_000_000,
    storage: memory(),
    ...overrides,
  };
}

test("other pages always start tracking", () => {
  assert.equal(isFreshThankYouLead(view({ pathname: "/contact/" })), true);
});

test("a fresh lc stamp starts tracking once", () => {
  const storage = memory();
  const search = "?lc=1700000000000&lead_name=Daniel";
  assert.equal(
    isFreshThankYouLead(view({ search, storage, now: 1_700_000_000_000 })),
    true,
  );
  assert.equal(
    isFreshThankYouLead(view({ search, storage, now: 1_700_000_000_000 })),
    false,
  );
});

test("an lc older than 15 minutes does not start tracking", () => {
  const now = 1_700_000_000_000;
  assert.equal(
    isFreshThankYouLead(
      view({ search: `?lc=${now - 16 * 60 * 1000}&lead_name=Daniel`, now }),
    ),
    false,
  );
});

test("a bare thank-you url does not start tracking", () => {
  assert.equal(isFreshThankYouLead(view({ search: "" })), false);
});

test("a pre-deploy thank-you with an internal referrer starts once", () => {
  const storage = memory();
  const search = "?lead_name=Daniel&service=House+Washing";
  const referrer = "https://wsicleaning.com/contact/";
  assert.equal(isFreshThankYouLead(view({ search, referrer, storage })), true);
  assert.equal(isFreshThankYouLead(view({ search, referrer, storage })), false);
});

test("a pre-deploy thank-you from an external referrer does not start", () => {
  assert.equal(
    isFreshThankYouLead(
      view({
        search: "?lead_name=Daniel",
        referrer: "https://www.google.com/",
      }),
    ),
    false,
  );
});

test("blocked storage fails open", () => {
  const storage = {
    getItem() {
      throw new Error("blocked");
    },
    setItem() {
      throw new Error("blocked");
    },
  };
  assert.equal(
    isFreshThankYouLead(
      view({ search: "?lc=1700000000000&lead_name=Daniel", storage }),
    ),
    true,
  );
});

test("corrupt storage fails open", () => {
  const storage = memory();
  storage.setItem("wsi_ty_seen", "{");
  assert.equal(
    isFreshThankYouLead(
      view({ search: "?lc=1700000000000&lead_name=Daniel", storage }),
    ),
    true,
  );
});
