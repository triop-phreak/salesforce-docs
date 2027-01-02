---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 05e1d9a5a671917e959757b64140146e70cbfce305c7aabb53ad038f41a32066
title: InvokeDelete
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformAPIInvokeDelete.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformAPIInvokeDelete.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 34db831237daf2330508773c116ac1a43f8c8bf70f67dc259f0002522dec4951
products:
  - Marketing Cloud Engagement
---
# InvokeDelete

Invokes the Delete method on the specified object.

## Syntax

`InvokeDelete(1, 2, 3)`

## Function Properties

| Ordinal | Type   | Description                                                                                                                                                      |
| ------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1**   | string | Required. The object on which to perform the Delete method.                                                                                                      |
| **2**   | array  | Required. An array that contains the status and `RequestID` of the API call. Pre-size the array by passing an array that contains two elements, such as `[0,0]`. |
| **3**   | string | The API configuration options to include in the call. Can be `null`.                                                                                             |

## Example

This example invokes the `Delete` method on the `DeleteRequest` object. The `StatusAndRequestID` array holds the status and request ID of the API call.

```js
<script runat="server">
  var StatusAndRequestID = [0,0]; var newObject =
  Platform.Function.InvokeDelete(DeleteRequest,StatusAndRequestID); var status =
  StatusAndRequestID[0]; var requestID = StatusAndRequestID[1];
</script>
```
