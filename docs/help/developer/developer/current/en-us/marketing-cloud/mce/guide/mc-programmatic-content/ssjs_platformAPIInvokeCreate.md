---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6ea4175d67454c35ddb15d15448cfc79d5ef9aff43dc1f3f2483c18fb000b68b
title: InvokeCreate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformAPIInvokeCreate.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformAPIInvokeCreate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f7965cb6421f9760c3e0b29d7c6c2659a248b9355f3cab620f8e8ff8668065b8
products:
  - Marketing Cloud Engagement
---
# InvokeCreate

Invokes the Create method on the specified object.

## Syntax

`InvokeCreate(1, 2, 3)`

## Function Properties

| Ordinal | Type   | Description                                                                                                                                                      |
| ------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1**   | string | Required. The object on which to perform the Create method.                                                                                                      |
| **2**   | array  | Required. An array that contains the status and `RequestID` of the API call. Pre-size the array by passing an array that contains two elements, such as `[0,0]`. |
| **3**   | string | The API configuration options to include in the call. Can be `null`.                                                                                             |

## Example

This example invokes the `Create` method on the `CreateRequest` object. The `StatusAndRequestID` array holds the status and request ID of the API call.

```js
<script runat="server">
  var StatusAndRequestID = [0,0]; var newObject =
  Platform.Function.InvokeCreate(CreateRequest,StatusAndRequestID); var status =
  StatusAndRequestID[0]; var requestID = StatusAndRequestID[1];
</script>
```
