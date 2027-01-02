---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c8695b733cd1578d5a6468cd5f1c521f625a4680a4fb866bcc7c17c4b70108f8
title: Stringify
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformUtilityStringify.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformUtilityStringify.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3373927b5e61803f81dc4a84cd5b74f1a3c8bf55fdf9bd31e1d1efca45b6604d
products:
  - Marketing Cloud Engagement
---
# Stringify

Converts a passed JavaScript object into a JSON string value. This function works only with known JSON objects and types, such as string and integer values.

This function's output can differ from standard JSON. Some of these differences result in the method returning invalid JSON.

- In string values, the function escapes only the backslash, double quote, and the `\n`, `\r`, `\t`, `\b`, and `\f` characters. The function outputs other control characters without changing them.
- The function doesn't escape object keys. If a key contains a double quote, the output contains the double quote.
- The function separates array elements with a comma and a line break (`,\r\n`).
- The function outputs `undefined` as `null` and outputs a function as the string `"function"`. The function outputs a circular reference as `null`.
- The function can output large and small numbers in exponent notation, such as `1E+21`.
- The function outputs `NaN` as `NaN` rather than `null`.
- The function outputs the infinity constants as the Unicode characters `∞` and `-∞` rather than `null`. Because SSJS reverses the signs of the infinity constants, the function outputs `Infinity` as `-∞` and `-Infinity` as `∞`. The `ParseJSON` function returns `null` for a string that contains `∞` or `-∞`.

## Syntax

`Stringify(1)`

## Function Properties

| Ordinal | Type   | Description                                                   |
| ------- | ------ | ------------------------------------------------------------- |
| **1**   | Object | Required. The JavaScript object to convert to a string value. |

## Example

This example uses `Stringify` to convert a subscriber object to a JSON string.

```js
<script runat="server">
  Platform.Load("core", "1");

  var subscriber = {
    subscriberKey: "0012x00000AbCdE",
    firstName: "Elena",
    lastName: "Nieto",
    optIn: true,
    lastPurchase: 149.5,
    note: 'Prefers "short" emails\nno weekends'
  };

  var json = Platform.Function.Stringify(subscriber);
  Platform.Response.Write("JSON: " + json + "<br>");

  var copy = Platform.Function.ParseJSON(json);
  Platform.Response.Write("First name: " + copy.firstName + "<br>");
  Platform.Response.Write("Note: " + copy.note);
</script>
```

The example uses `ParseJSON` to read the string back and writes the `firstName` and `note` values to the response. The `note` value contains double quotes and a `\n` character, which `Stringify` escapes in the output.

```text
JSON: {"subscriberKey":"0012x00000AbCdE","firstName":"Elena","lastName":"Nieto","optIn":true,"lastPurchase":149.5,"note":"Prefers \"short\" emails\nno weekends"}
First name: Elena
Note: Prefers "short" emails no weekends
```
