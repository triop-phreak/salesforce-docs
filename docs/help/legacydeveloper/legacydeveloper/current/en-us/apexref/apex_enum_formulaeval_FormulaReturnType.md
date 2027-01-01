---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 7df615bca5e805d87da76a6b183862bef0dca696cbd93129d7b79bd34044e310
title: FormulaReturnType Enum
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_enum_formulaeval_FormulaReturnType.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_enum_formulaeval_FormulaReturnType.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 077cc24563a6bf593995322eea892b49f98c0c618ddd329c4ec86bd9a190a33a
description: Specifies the return type for the withReturnType(returnType) method.
---
# FormulaReturnType Enum

Specifies the return type for the withReturnType(returnType) method.

## Enum Values

The following are the values of the FormulaEval.FormulaReturnType enum.

| Value | Description |
| --- | --- |
| BOOLEAN | A value that can only be assigned true, false, or null. |
| DATE | A value that indicates a particular day. |
| DATETIME | A value that indicates a particular day and time, such as a timestamp. |
| DECIMAL | A number that includes a decimal point. Decimal is an arbitrary precision number. |
| DOUBLE | A 64-bit number that includes a decimal point. |
| ID | Any valid 18-character Lightning Platform record identifier. |
| INTEGER | A 32-bit number that doesn’t include a decimal point. |
| LONG | A 64-bit number that doesn’t include a decimal point. |
| STRING | Any set of characters surrounded by single quotes. |
| TIME | A value that indicates a particular time. |