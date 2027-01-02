---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1b6047028c979ecb845175a2f839886b388078a15d118b9616f027790f90d1f0
title: InvokeConfigure
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformAPIInvokeConfigure.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformAPIInvokeConfigure.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fb7be05e7bc6a307b2fe714393327e43eb3799864abc5cdbe36d19ea39439d8f
products:
  - Marketing Cloud Engagement
---
# InvokeConfigure

Invokes the Configure method on the specified object.

## Syntax

`InvokeConfigure(1, 2, 3, 4)`

## Function Properties

| Ordinal | Type   | Description                                                                                                                                                      |
| ------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1**   | string | Required. The object on which to perform the Configure method.                                                                                                   |
| **2**   | string | Required. The method to perform on the object.                                                                                                                   |
| **3**   | array  | Required. An array that contains the status and `RequestID` of the API call. Pre-size the array by passing an array that contains two elements, such as `[0,0]`. |
| **4**   | string | The API configuration options to include in the call. Can be `null`.                                                                                             |

## Example

This example invokes the `create` method on the `ConfigureObject` object. The `StatusAndRequestID` array holds the status and request ID of the API call.

```js
<script runat="server">
  var StatusAndRequestID = [0,0]; var newObject =
  Platform.Function.InvokeConfigure(ConfigureObject,"create",StatusAndRequestID);
</script>
```
