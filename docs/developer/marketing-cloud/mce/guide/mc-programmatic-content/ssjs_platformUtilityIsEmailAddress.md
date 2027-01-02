---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cd110f58243873228d718cbe48caf0fa2d7bbe40c9efc34b1516dd348758ec2b
title: IsEmailAddress
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformUtilityIsEmailAddress.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformUtilityIsEmailAddress.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5165105b3f927abab9c57359b7c9c3a3d3788031e76cc0000e2261a2c976c648
products:
  - Marketing Cloud Engagement
---
# IsEmailAddress

Evaluates whether a string is a valid email address. This function returns a boolean based on the evaluation.

## Syntax

`Platform.Function.IsEmailAddress(1)`

## Function Properties

| Ordinal | Type   | Description                       |
| ------- | ------ | --------------------------------- |
| **1**   | String | Required. The string to evaluate. |

## Example

This code example evaluates a string to determine if it's a valid email address.

```js
<script runat="server">Platform.Function.IsEmailAddress("acruz@example.com");</script>
```

The function returns `true`.
