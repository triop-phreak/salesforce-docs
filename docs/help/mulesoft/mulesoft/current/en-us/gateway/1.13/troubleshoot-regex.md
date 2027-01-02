---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: cb1c83088cf8d2f5da1837f9c84382ed555af1375706815bcd36b723bee7c6bb
title: Troubleshooting Regular Expression Compatibility Issues
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/1.13/troubleshoot-regex.md
canonical_url: https://docs.mulesoft.com/gateway/1.13/troubleshoot-regex
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 057300990588654e4174eb5c3d6ed849a853b83d713e76fe419dce8eaa3e26bb
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.13"
latest: false
---
---
product: Omni Gateway
version: 1.13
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
