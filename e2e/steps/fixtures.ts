import { test as base, createBdd } from "playwright-bdd";

export const test = base.extend<{ pageErrors: Error[] }>({
  pageErrors: [
    async ({ page }, use) => {
      const errors: Error[] = [];
      page.on("pageerror", (error) => errors.push(error));
      await use(errors);
    },
    { auto: true },
  ],
});

export const { Given, When, Then } = createBdd(test);
