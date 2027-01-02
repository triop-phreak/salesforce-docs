---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 92db2e8555c949e17fb95b4d484e24a471b648275b710bd9b7469bded9daa353
title: Troubleshooting Regular Expression Compatibility Issues
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/1.9/flex-troubleshoot-regex.md
canonical_url: https://docs.mulesoft.com/gateway/1.9/flex-troubleshoot-regex
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e74bdbc54c5a2940af1d01a6fdfe86c38bede2b3747678576334abfd46333559
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.9"
latest: false
---
---
product: Omni Gateway
version: 1.9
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
