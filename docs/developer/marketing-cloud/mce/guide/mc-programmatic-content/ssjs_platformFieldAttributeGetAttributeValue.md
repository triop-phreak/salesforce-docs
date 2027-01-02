---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ecb8abc4dbac170423476fdb0d3c0068a7b07e0000be77bf78b8af7b699966ed
title: GetAttributeValue
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformFieldAttributeGetAttributeValue.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformFieldAttributeGetAttributeValue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7c7dd8894f88a173e3424a5ee9abaab89505a28dd4cdaf86701ba297668eb077
products:
  - Marketing Cloud Engagement
---
# GetAttributeValue

Returns the value from a specified attribute or sendable data extension field.

## Syntax

`GetAttributeValue(1)`

| Ordinal | Type   | Description                                                                        |
| ------- | ------ | ---------------------------------------------------------------------------------- |
| 1       | string | Required. The attribute or sendable data extension field to retrieve the value of. |

## Example

This example retrieves the email address for a contact and outputs the value to the browser.

```js
<script runat="server">
  var contactEmail = Platform.Recipient.GetAttributeValue('EmailAddr');
  Platform.Response.Write(contactEmail);
</script>
```
