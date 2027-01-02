---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0050412314d967b50513f759e4071c8ae60f60655c9640bb538d1f110e06b06c
title: Stringify
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_utilitiesStringify.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_utilitiesStringify.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: de175d6fe1e7f2db43c2433ba67412633b6f131d175928007d0c3304dfad4151
products:
  - Marketing Cloud Engagement
---
# Stringify

Transforms an object into a string value.

## Syntax

`Stringify(1)`

## Function Properties

| Ordinal | Type   | Description                                            |
| ------- | ------ | ------------------------------------------------------ |
| **1**   | Object | Required. The object to transform into a string value. |

## Example

In this sample code, the function transforms the object into a string format.

```js
Stringify(myDataObject);
```

### Output Format

This function doesn't always return valid JSON.

- In string values, the function escapes only the backslash, double quote, and the `\n`, `\r`, `\t`, `\b`, and `\f` characters. The function outputs other control characters without changing them.
- The function doesn't escape object keys. If a key contains a double quote, the output contains the double quote.
- The function separates array elements with a comma and a line break (`,\r\n`).
- The function outputs `undefined` as `null` and outputs a function as the string `"function"`. The function outputs a circular reference as `null`.
- The function can output large and small numbers in exponent notation, such as `1E+21`.
