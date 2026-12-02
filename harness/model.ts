import { openai } from "@ai-sdk/openai";
import { defaultSettingsMiddleware, wrapLanguageModel } from "ai";

// The one place the model is configured.
//   - cheaper for a workshop → a "-mini" / "-nano" variant (e.g. "gpt-5-mini")
//   - this default            → "gpt-6-luna"
//
// The provider reads OPENAI_API_KEY from the environment at request time
// (the server loads it from .dev.vars on startup).
//
// Service tier "flex": cheaper, slower requests that may return 429
// "resource unavailable" under load. Wrapping the model here means every
// call in the harness uses it, without repeating the option at each call site.
export const model = wrapLanguageModel({
  model: openai("gpt-6-luna"),
  middleware: defaultSettingsMiddleware({
    settings: { providerOptions: { openai: { serviceTier: "flex" } } },
  }),
});
