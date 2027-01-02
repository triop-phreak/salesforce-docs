---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 57330d0bc78c26d1fe1503ca2a907de9fe4500a09e0a7f852ed34aa539e12e0b
title: decimalPow
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.11/dw-math-functions-decimalpow.md
canonical_url: https://docs.mulesoft.com/dataweave/2.11/dw-math-functions-decimalpow
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5568bc347649af4d30ddbcf67f5d0e93053a870b9b7b7ae3824c1bc9dbaa103e
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.11"
latest: false
---
---
product: DataWeave
version: 2.11
---

# decimalPow

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## decimalPow(base: Number, exponent: Number, ctx: OperationContext = DECIMAL\_128\_CONTEXT): Number

Returns a number with value base^exponent with rounding specified by the operation context. The
maximum value for exponent is 99999999.
