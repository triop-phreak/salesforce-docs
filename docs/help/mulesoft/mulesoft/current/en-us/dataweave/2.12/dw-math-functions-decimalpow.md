---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e8d298b746c232d862dfb6ae8cef7834a90c4900f56a221a8462f1b1f4b6c511
title: decimalPow
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.12/dw-math-functions-decimalpow.md
canonical_url: https://docs.mulesoft.com/dataweave/2.12/dw-math-functions-decimalpow
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 87cfc2b59c4f9b47079037cb5d542900809fb16aed183936c73bd6c782f92153
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.12"
latest: false
---
---
product: DataWeave
version: 2.12
---

# decimalPow

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## decimalPow(base: Number, exponent: Number, ctx: OperationContext = DECIMAL\_128\_CONTEXT): Number

Returns a number with value base^exponent with rounding specified by the operation context. The
maximum value for exponent is 99999999.
