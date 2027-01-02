---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: eec5438e59447eb2783e06cf8b48a6e4db93eacf7ccb0b457c4c69a2b1fced33
title: decimalPow
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/latest/dw-math-functions-decimalpow.md
canonical_url: https://docs.mulesoft.com/dataweave/latest/dw-math-functions-decimalpow
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 09fb503d761bccccf2597061ec30ec8f036179cc08f96875741011c2d2ae8bed
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.13"
latest: true
---
---
product: DataWeave
version: 2.13
is-latest-version: true
---

# decimalPow

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## decimalPow(base: Number, exponent: Number, ctx: OperationContext = DECIMAL\_128\_CONTEXT): Number

Returns a number with value base^exponent with rounding specified by the operation context. The
maximum value for exponent is 99999999.
