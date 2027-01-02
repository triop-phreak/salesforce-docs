---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9f3613e050e1561d18245ad39fe09e27921156e1fb4b89e44b68c2c682ae095f
title: InvokeExtract
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformAPIInvokeExtract.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformAPIInvokeExtract.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9198bb7653ca48001de21acb0e47bbfa4a699ccef7bca5b7ee2ea590aa3cf729
products:
  - Marketing Cloud Engagement
---
# InvokeExtract

Invokes the Extract method on the specified object.

## Syntax

`InvokeExtract(1, 2)`

## Function Properties

| Ordinal | Type   | Description                                                                                                                                                    |
| ------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1**   | string | Required. The object on which to perform the Extract method.                                                                                                   |
| **2**   | array  | Required. An array that contains the status and RequestID of the API call. Pre-size the array by passing an array that contains two elements, such as `[0,0]`. |

## Example

This example invokes the `Extract` method on the `ExtractRequest` object. The `StatusAndRequestID` array holds the status and request ID of the API call.

```js
<script runat="server">
  var StatusAndRequestID = [0,0]; var newObject =
  Platform.Function.InvokeExtract(ExtractRequest,StatusAndRequestID); var status =
  StatusAndRequestID[0]; var requestID = StatusAndRequestID[1];
</script>
```
