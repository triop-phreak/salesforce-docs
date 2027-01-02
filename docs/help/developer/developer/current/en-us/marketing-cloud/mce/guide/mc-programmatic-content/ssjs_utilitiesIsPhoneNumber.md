---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c895213286074deb54bc8db879016b7201c9e6dd8106182e4ff67d6500958c92
title: IsPhoneNumber
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_utilitiesIsPhoneNumber.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_utilitiesIsPhoneNumber.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bfeaa13a543986674daa8156451b0bbe2483c140cf13595a36292dacdbf4b96f
products:
  - Marketing Cloud Engagement
---
# IsPhoneNumber

Evaluates a string value and determines if that string value contains a valid North American Numbering Plan (NANP) phone number. This function returns a boolean.

## Syntax

`IsPhoneNumber(1)`

## Function Properties

| Ordinal | Type   | Description                       |
| ------- | ------ | --------------------------------- |
| **1**   | String | Required. The string to evaluate. |

## Valid Phone Numbers

The function validates only North American Numbering Plan phone numbers. A phone number is valid if it meets these criteria.

- The number contains 10 digits, or 11 digits that start with `1`.
- The first digit of the area code and the first digit of the exchange are 2 through 9.
- The number contains no characters other than digits, white space, parentheses, hyphens, and periods. A number that starts with a plus sign (`+`) isn't valid.

If a phone number doesn't meet all of these requirements, the function always returns `False`, even if the phone number is valid. For example, E.164-formatted phone numbers always return `False` because they contain `+`.

## Example

This example checks whether the string `3175555555` is a valid phone number.

```js
<script runat="server">
  Platform.Load("core","1.1.5"); var phoneNumberTest = IsPhoneNumber("+13175555555");
  Write(phoneNumberTest);
</script>
```

The code returns `True`.
