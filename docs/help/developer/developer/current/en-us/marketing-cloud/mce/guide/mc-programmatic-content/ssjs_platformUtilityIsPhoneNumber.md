---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a43acc5f8cb227e2c6098a74d6b8cbef8bb0afdb27e367b785c1d855163f9ade
title: Platform.Utility.IsPhoneNumber()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformUtilityIsPhoneNumber.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformUtilityIsPhoneNumber.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 742e68089307c7c7d3ea6075c8aad6967c9aaaae117c284fbaf7793f41f48c07
products:
  - Marketing Cloud Engagement
---
# Platform.Utility.IsPhoneNumber()

Evaluates a string value and determines if that string value contains a valid North American Numbering Plan (NANP) phone number. This function returns a boolean.

## Syntax

`IsPhoneNumber(1)`

## Function Properties

| Ordinal | Type   | Description                       |
| ------- | ------ | --------------------------------- |
| **1**   | String | Required. The string to evaluate. |

## Valid Phone Numbers

The function validates only NANP phone numbers that meet these criteria:

- The number contains 10 digits, or 11 digits when the first digit is `1`.
- The first digit of the area code and the first digit of the exchange are 2–9.
- The number contains no characters other than digits, white space, parentheses, hyphens, and periods.

If a phone number doesn't meet all of these requirements, the function always returns `False`, even if the phone number is valid. For example, E.164-formatted phone numbers always return `False` because they contain `+`.

## Example

This example checks whether the string `3175555555` is a valid phone number.

```js
<script runat="server">
  var phoneNumberTest = Platform.Function.IsPhoneNumber("3175555555");
  Platform.Response.Write(phoneNumberTest);
</script>
```

The code returns `True`.

## See Also

- [isPhoneNumber()](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_utilitiesIsPhoneNumber.md)
