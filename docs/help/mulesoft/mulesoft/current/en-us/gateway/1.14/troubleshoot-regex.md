---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ee20118c58a07f65e434f9bafbb5801e34647962c3598b1c5c396c9a9095c20f
title: Troubleshooting Regular Expression Compatibility Issues
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/1.14/troubleshoot-regex.md
canonical_url: https://docs.mulesoft.com/gateway/1.14/troubleshoot-regex
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ce2c81ab34e612de394ae643585034b4c1296a712bff77c70c66c0f0276a5782
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.14"
latest: false
---
---
product: Omni Gateway
version: 1.14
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
