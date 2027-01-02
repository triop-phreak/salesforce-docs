---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ff5cd2e61ab2dc9be9ece2a880a1452e9baba27016b3d3a2c2d41a6367db194c
title: FormulaReturnType Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-formulaeval/formulareturntype/apex-enum-formulaeval-formulareturntype.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-enum-formulaeval-formulareturntype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d73f5ebfee2d4f53d87a2a4a55c5d5875859c2dd64093ee6f80a94339924650f
products:
  - Salesforce Platform
---

# FormulaReturnType Enum

Specifies the return type for the `withReturnType(returnType)` method.

## Enum Values

The following are the values of the `FormulaEval.FormulaReturnType` enum.

|Value|Description|
|-----|-----------|
|`BOOLEAN`|A value that can only be assigned `true`, `false`, or `null`.|
|`DATE`|A value that indicates a particular day.|
|`DATETIME`|A value that indicates a particular day and time, such as a timestamp.|
|`DECIMAL`|A number that includes a decimal point. Decimal is an arbitrary precision number.|
|`DOUBLE`|A 64-bit number that includes a decimal point.|
|`ID`|Any valid 18-character Lightning Platform record identifier.|
|`INTEGER`|A 32-bit number that doesn’t include a decimal point.|
|`LONG`|A 64-bit number that doesn’t include a decimal point.|
|`STRING`|Any set of characters surrounded by single quotes.|
|`TIME`|A value that indicates a particular time.|

