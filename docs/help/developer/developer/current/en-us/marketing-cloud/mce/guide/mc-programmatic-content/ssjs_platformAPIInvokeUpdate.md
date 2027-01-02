---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a7de6babcfa149c2740b4fc17b460c385a9f5193b6c0276d153f8a7c9edc7316
title: InvokeUpdate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformAPIInvokeUpdate.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformAPIInvokeUpdate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4a88c719fba8a107563eaa33c18d1e55aa1e35b9b97e375b563162534d1a9770
products:
  - Marketing Cloud Engagement
---
# InvokeUpdate

Invokes the Update method on the specified object.

## Syntax

`InvokeUpdate(1, 2, 3)`

## Function Properties

| Ordinal | Type   | Description                                                                                                                                                      |
| ------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1**   | string | Required. The object on which to perform the Update method.                                                                                                      |
| **2**   | array  | Required. An array that contains the status and `RequestID` of the API call. Pre-size the array by passing an array that contains two elements, such as `[0,0]`. |
| **3**   | string | The API configuration options to include in the call. Can be `null`.                                                                                             |

## Example

This example invokes the `Update` method on the `UpdateRequest` object. The `StatusAndRequestID` array holds the status and request ID of the API call.

```js
<script runat="server">
  var StatusAndRequestID = [0,0]; var newObject =
  Platform.Function.InvokeUpdate(UpdateRequest,StatusAndRequestID); var status =
  StatusAndRequestID[0]; var requestID = StatusAndRequestID[1];
</script>
```
