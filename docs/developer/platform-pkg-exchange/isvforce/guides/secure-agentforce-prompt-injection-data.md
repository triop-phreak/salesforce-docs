---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0e6813003776b706a96fadbd838058a5567ee88e45f2e97bf4317a8add335385
title: Validate User-Controlled Data Added to a Prompt
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/secure-agentforce-prompt-injection-data.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/secure-agentforce-prompt-injection-data.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d778a72a092f6c14b23fa59cc57f4e393177cf2a2379ca891c30c50920f90894
products:
  - AppExchange
---

# Validate User-Controlled Data Added to a Prompt

Before including user-controlled data in a prompt, validate the data. Ensure it meets criteria for an acceptable input based on your use case. If the criteria isn't met, don’t include the data in the prompt.

Common criteria include:

-   An allowlist of characters or words that are acceptable as input, such as the use of zero-width characters. This reduces the likelihood of a prompt injection exploit. Promptfoo's guide to jailbreaking LLMs has examples of prompt injection permutations using different characters and formatting.
-   Length limitations. This helps limit the effectiveness of Do Anything Now or virtualization attacks.

