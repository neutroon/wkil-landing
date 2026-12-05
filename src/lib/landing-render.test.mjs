import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import { createTranslator } from "next-intl";

import { composeLandingCopy, composePricingReply } from "./landing-copy.ts";

const plans = JSON.parse(
  readFileSync(new URL("../data/plans.snapshot.json", import.meta.url), "utf8"),
);
const messages = Object.fromEntries(
  ["ar", "en"].map((locale) => [
    locale,
    JSON.parse(
      readFileSync(new URL(`../../messages/${locale}/landing.json`, import.meta.url), "utf8"),
    ),
  ]),
);
const format = new Intl.NumberFormat("en-US");

function translatorFor(locale) {
  return createTranslator({
    locale,
    messages: { landing: messages[locale] },
    namespace: "landing",
  });
}

function compose(locale, catalog = plans) {
  return composeLandingCopy(messages[locale], catalog, translatorFor(locale));
}

function allStrings(value, found = []) {
  if (typeof value === "string") found.push(value);
  else if (value && typeof value === "object") Object.values(value).forEach((v) => allStrings(v, found));
  return found;
}

for (const locale of ["ar", "en"]) {
  test(`${locale}: each plan card shows its numbers from the catalog`, () => {
    const copy = compose(locale);

    assert.deepEqual(
      copy.pricing.plans.map((plan) => plan.id),
      ["free", "starter", "growth", "scale"],
    );

    copy.pricing.plans.forEach((card, index) => {
      const plan = plans.plans[index];
      const text = card.features.join("\n");

      assert.equal(card.price, format.format(plan.priceEgp));
      assert.equal(card.recommended, plan.recommended);
      // The team first, then replies to customers, then order confirmations.
      assert.ok(card.features[0].includes(format.format(plan.assistantTasksPerWeek)), card.id);
      assert.ok(card.features[1].includes(format.format(plan.aiReplies)), card.id);
      if (plan.confirmationsUnlimited) {
        assert.ok(!text.includes(format.format(plan.monthlyCredits)), `${card.id} shows no credits`);
        assert.equal(card.features[2], messages[locale].pricing.unlimitedConfirmations, card.id);
      } else {
        assert.ok(card.features[1].includes(format.format(plan.confirmations)), card.id);
      }
      assert.equal(
        text.includes(messages[locale].pricing.poweredByBadge),
        plan.poweredByBadge,
        `${card.id} badge`,
      );
    });
  });

  test(`${locale}: paid cards say unlimited confirmations and never "or N confirmations"; Free keeps it`, () => {
    const { pricing } = compose(locale);
    const unlimited = messages[locale].pricing.unlimitedConfirmations;
    const orConfirmations =
      locale === "en" ? /\bor confirms (up to )?[\d,]+ orders/ : /أو يأكد (لحد )?[\d,]+ طلب/;
    const [free, ...paid] = pricing.plans;

    assert.equal(paid.length, 3);
    for (const card of paid) {
      const text = card.features.join("\n");
      const plan = plans.plans.find((candidate) => candidate.id === card.id);

      assert.equal(card.features.filter((line) => line === unlimited).length, 1, card.id);
      assert.doesNotMatch(text, orConfirmations, card.id);
      assert.ok(card.features[1].includes(format.format(plan.aiReplies)), card.id);
    }
    assert.ok(!free.features.includes(unlimited));
    assert.match(free.features[1], orConfirmations);
    assert.ok(free.features[1].includes(format.format(plans.plans[0].confirmations)));
    // Free's confirmations are a monthly cap, not a promise of that many.
    assert.match(
      free.features[1],
      locale === "en" ? /confirms up to [\d,]+ orders a month$/ : /يأكد لحد [\d,]+ طلب في الشهر$/,
    );
  });

  test(`${locale}: a plan without the unlimited flag gets no unlimited line`, () => {
    const changed = structuredClone(plans);
    changed.plans[1].confirmationsUnlimited = false;
    const card = compose(locale, changed).pricing.plans[1];

    assert.ok(!card.features.includes(messages[locale].pricing.unlimitedConfirmations));
  });

  test(`${locale}: cards show replies and team tasks, never credits`, () => {
    const { pricing } = compose(locale);

    assert.deepEqual(
      pricing.plans.map((plan) => plan.features[1].match(/[\d,]+/)[0]),
      ["50", "375", "2,250", "5,000"],
    );
    assert.deepEqual(
      pricing.plans.map((plan) => plan.features[0].match(/[\d,]+/)[0]),
      ["5", "11", "55", "110"],
    );
    for (const plan of pricing.plans) {
      assert.match(plan.features[0], locale === "en" ? /^A full team for your work/ : /^فريق كامل لشغلك هيعملك حوالي/);
      assert.match(plan.features[1], locale === "en" ? /^Wkil answers/ : /^وكيل هيرد على/);
    }
    if (locale === "ar") {
      assert.equal(pricing.plans[0].features[0], "فريق كامل لشغلك هيعملك حوالي 5 مهام في الأسبوع");
      assert.equal(pricing.plans[2].features[0], "فريق كامل لشغلك هيعملك حوالي 55 مهمة في الأسبوع");
      assert.equal(pricing.plans[2].features[1], "وكيل هيرد على 2,250 رسالة من عملائك");
      assert.equal(pricing.plans[2].features[2], "تأكيد طلبات بلا حدود");
    }
    assert.deepEqual(
      pricing.plans.map((plan) => plan.price),
      ["0", "699", "1,999", "3,999"],
    );
  });

  test(`${locale}: hero, signup, agency, trial, notes and accordions use the catalog`, () => {
    const copy = compose(locale);
    const [pack, , custom] = copy.pricing.accordions;

    assert.match(copy.hero.note, /\b50\b/);
    assert.match(copy.signup.title, /\b50\b/);
    assert.match(copy.audience.items[1].gain, /\b3\b/);
    assert.match(copy.pricing.trial.text, /\b14\b/);
    assert.match(copy.pricing.trial.text, /\b375\b/);
    assert.match(copy.pricing.notes[0], /\b4\b/);
    assert.match(
      copy.pricing.trial.text,
      locale === "en" ? /unlimited order confirmations/ : /تأكيد طلبات بلا حدود/,
    );
    for (const n of ["249", "250", "90"]) {
      assert.ok(pack.answer.includes(n), `pack ${n}`);
    }
    assert.doesNotMatch(pack.answer, locale === "en" ? /or [\d,]+ confirmations/ : /أو [\d,]+ تأكيد/);
    assert.ok(custom.question.includes("5,000"));
    assert.ok(custom.answer.includes("7,999"));
  });

  test(`${locale}: pricing never says replies on their own, only customer messages`, () => {
    const { plans, trial, notes, accordions } = compose(locale).pricing;
    const text = JSON.stringify({ plans, trial, notes, accordions });
    assert.doesNotMatch(text, locale === "en" ? /\b[Rr]eplies\b/ : /الردود|(^|[\s"(])رد([\s،.]|$)/);
  });

  test(`${locale}: no placeholder or ICU syntax is left in the composed copy`, () => {
    for (const text of allStrings(compose(locale))) {
      assert.doesNotMatch(text, /[{}]/, text);
    }
  });

  test(`${locale}: a changed catalog number shows up without touching the copy`, () => {
    const changed = structuredClone(plans);
    changed.plans[1].monthlyCredits = 1600;
    changed.plans[1].aiReplies = 400;
    changed.plans[1].priceEgp = 749;
    changed.trial.days = 21;
    changed.pack.credits = 5000;
    changed.pack.aiReplies = 1250;

    const copy = compose(locale, changed);

    assert.ok(copy.pricing.plans[1].features[1].includes("400"));
    assert.equal(copy.pricing.plans[1].price, "749");
    assert.match(copy.pricing.trial.text, /\b21\b/);
    assert.ok(copy.pricing.accordions[0].answer.includes("1,250"));
  });

  test(`${locale}: the demo chat price reply names the four plans with catalog prices`, () => {
    const reply = composePricingReply(plans, translatorFor(locale));

    for (const price of ["699", "1,999", "3,999"]) {
      assert.ok(reply.includes(price), price);
    }
    assert.match(reply, locale === "en" ? /unlimited order confirmations/ : /تأكيد طلبات بلا حدود/);
    assert.doesNotMatch(reply, /[{}]/);
    assert.doesNotMatch(reply, /messenger|ماسنجر|site chat|شات الموقع/i);
  });
}

test("ar: the order confirmation credit keeps its singular form and takes a plural otherwise", () => {
  const one = compose("ar").pricing.notes[0];
  assert.match(one, /كل رسالة من عملائك بـ 4 نقط، وكل تأكيد بنقطة\./);
  assert.match(compose("en").pricing.notes[0], /each customer message uses 4 credits and each confirmation 1 credit\./);

  const two = structuredClone(plans);
  two.weights.orderConfirmation = 2;
  assert.match(compose("ar", two).pricing.notes[0], /كل تأكيد بـ 2 نقط\./);
  assert.match(compose("en", two).pricing.notes[0], /each confirmation 2 credits\./);
});
