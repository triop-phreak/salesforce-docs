---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a7a222f6d8d4f2c55498b218f7fa83f89ccc9f3eb27e07ff3863eb16868ba799
title: InvokePerform
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformAPIInvokePerform.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformAPIInvokePerform.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff625770380d53d75e410c1d564ffb17ca92f1b4c720c9541f00d30125c02a5e
products:
  - Marketing Cloud Engagement
---
# InvokePerform

Invokes the Perform method on the specified object.

## Syntax

`InvokePerform(1, 2, 3, 4)`

## Function Properties

| Ordinal | Type   | Description                                                                                                                                                      |
| ------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1**   | string | Required. The object to run the Perform method on.                                                                                                               |
| **2**   | string | Required. The method to perform on the object.                                                                                                                   |
| **3**   | array  | Required. An array that contains the status and `RequestID` of the API call. Pre-size the array by passing an array that contains two elements, such as `[0,0]`. |
| **4**   | string | The API configuration options to include in the call. Can be `null`.                                                                                             |

## Example

This example invokes the `Validate` method on an API object. The `StatusAndRequestID` array holds the status and request ID of the API call.

```js
<script runat="server">
  var StatusAndRequestID = [0,0]; var newObject =
  Platform.Function.InvokePerform(APIObject,"Validate",StatusAndRequestID); var status =
  StatusAndRequestID[0]; var requestID = StatusAndRequestID[1];
</script>
```
