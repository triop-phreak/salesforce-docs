---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 31cdfead31caef2a5ebd38f1fe4506a26163afbb8b1c9aca3345ef23b294f1bc
title: InvokeExecute
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformAPIInvokeExecute.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformAPIInvokeExecute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df6e40318c33c80a44366636e0f362382c15e699d40844c1471ee3f5e6b2a121
products:
  - Marketing Cloud Engagement
---
# InvokeExecute

Invokes the Execute method on the specified object. Returns an array of result objects.

## Syntax

`InvokeExecute(1, 2)`

## Function Properties

| Ordinal | Type   | Description                                                                                                                                                      |
| ------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1**   | string | Required. The object on which to perform the Execute method.                                                                                                     |
| **2**   | array  | Required. An array that contains the status and `RequestID` of the API call. Pre-size the array by passing an array that contains two elements, such as `[0,0]`. |

## Example

This example invokes the `Execute` method on the `ExecuteRequest` object. The `StatusAndRequestID` array holds the status and request ID of the API call.


```js
<script runat="server">
  var StatusAndRequestID = [0,0]; 
  var results = Platform.Function.InvokeExecute(ExecuteRequest,StatusAndRequestID); 
  var status = StatusAndRequestID[0]; var requestID = StatusAndRequestID[1];
</script>
```
