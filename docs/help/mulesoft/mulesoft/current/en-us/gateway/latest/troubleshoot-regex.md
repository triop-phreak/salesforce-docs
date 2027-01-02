---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: cf55a287a95c6a698ac0dee76dcfb4c2bb33e5e9d035aefe3d09cdd22465b21a
title: Troubleshooting Regular Expression Compatibility Issues
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/latest/troubleshoot-regex.md
canonical_url: https://docs.mulesoft.com/gateway/latest/troubleshoot-regex
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 769d23075eb9ffe73ed58a3d027e7bd1c54985e105a88ea18979877c5d9b16c0
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.15"
latest: true
---
---
product: Omni Gateway
version: 1.15
is-latest-version: true
---

# Troubleshooting Regular Expression Compatibility Issues

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Troubleshoot compatibility issues that occur when using regular expressions:

- [Negative Lookaheads](#troubleshoot-negative-lookaheads)

## Negative Lookaheads

Omni Gateway conforms to
[Google RE2 regular expression syntax](https://github.com/google/re2/wiki/Syntax), which does not
support negative lookaheads.

## See Also

- [Known Issues](https://help.salesforce.com/s/issues)
