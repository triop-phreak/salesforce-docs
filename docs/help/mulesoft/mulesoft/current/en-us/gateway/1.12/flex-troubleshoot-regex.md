---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c88900cbe539d9cfd6eced2e2231d37226aa39e1a104fa00f5b6fb3c18f54328
title: Troubleshooting Regular Expression Compatibility Issues
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/1.12/flex-troubleshoot-regex.md
canonical_url: https://docs.mulesoft.com/gateway/1.12/flex-troubleshoot-regex
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ee6118487152bd11c2d03fb50b75ab189d9d406689ddf73839b470d4bbc6d4a4
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.12"
latest: false
---
---
product: Omni Gateway
version: 1.12
---

# Troubleshooting Regular Expression Compatibility Issues

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Troubleshoot compatibility issues that occur when using regular expressions:

- [Negative Lookaheads](#troubleshoot-negative-lookaheads)

## Negative Lookaheads

Flex Gateway conforms to
[Google RE2 regular expression syntax](https://github.com/google/re2/wiki/Syntax), which does not
support negative lookaheads.

## See Also

- [Known Issues](https://help.salesforce.com/s/issues)
