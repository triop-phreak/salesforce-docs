---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f7581e324fdd8071c59cb492b752c19945ce57a5ed0dbbe0b00de9b4294f6c11
title: Use Random Sequence Enclosures and Prompt Sandwiching
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/secure-agentforce-prompt-injection-enclosure.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/secure-agentforce-prompt-injection-enclosure.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 64457a1874ffb353facc052d5f310b08d6cf383f3350c7680299d67a32d8d812
products:
  - AppExchange
---

# Use Random Sequence Enclosures and Prompt Sandwiching

If untrusted or user-controlled data is included in a prompt, use a secure random-sequence enclosure to clearly segment the data from other instructions in the prompt. The goal is to prevent an attacker from guessing the random sequence.

While you can segment the data using symbols, such as `“””<user input>”””`, this isn’t a security best practice. Instead, use a random-sequence enclosure, such as `AK6524SH_YTHW923 <data> AK6524SH_YTHW923`. This makes it harder for an attacker to break out of the data enclosure and jailbreak the prompt.

To implement a random-sequence enclosure:

-   Generate a random set of tokens to use for each untrusted data enclosure. Make the token long enough that an attacker can't guess or infer it. Generate the token with a secure random source.
-   Use a new random token sequence for each prompt inference operation.
-   In your prompt instructions, clearly indicate what the random-sequence enclosure is and the data it contains.

You can also reinforce instructions for the LLM by placing prompt instructions before and after the untrusted data in the prompt. This mitigation strategy is called prompt sandwiching. The [Sandwich Defense](https://learnprompting.org/docs/prompt_hacking/defensive_measures/sandwich_defense) by Learn Prompting has an example.

