---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2337104f2d96a4701f9756eb5d38ebaad6ecd46fa0257ceb419c4c95d1b66513
title: InvokeSchedule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformAPIInvokeSchedule.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformAPIInvokeSchedule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4b8ef720e91cbdd7d46671d2fb5538d19137a43ae422c7783b7b13ed760c06a1
products:
  - Marketing Cloud Engagement
---
# InvokeSchedule

Invokes the Schedule method on the specified object.

## Syntax

`InvokeSchedule(1, 2, 3, 4, 5)`

## Function Properties

| Ordinal | Type   | Description                                                                                                                                                    |
| ------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1**   | string | Required. The object on which to perform the Schedule method.                                                                                                  |
| **2**   | string | Required. The method to perform on the object.                                                                                                                 |
| **3**   | string | Required. The schedule definition object to use with the Schedule method.                                                                                      |
| **4**   | array  | Required. An array that contains the status and RequestID of the API call. Pre-size the array by passing an array that contains two elements, such as `[0,0]`. |
| **5**   | string | The API configuration options to include in the call. Can be `null`.                                                                                           |

## Example

This example invokes the `Validate` method on an API object and uses a schedule definition. The `StatusAndRequestID` array holds the status and request ID of the API call.


```js
<script runat="server">
  var StatusAndRequestID = [0,0];
  var newObject = Platform.Function.InvokeSchedule(APIObject,"Validate",scheduleDefinition,StatusAndRequestID,Options);
  var statusMessage = StatusAndRequestID[0]; 
  var errorCode = StatusAndRequestID[1]; 
  var scheduleResponse = StatusAndRequestID[2];
</script>
```
