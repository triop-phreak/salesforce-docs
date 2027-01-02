---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 22358f9e9ada15f1eb99c04e59b238fa53c37058ef7a3202d5d58ed0e1a01f84
title: Perform via WSProxy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_WSProxy_perform.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_WSProxy_perform.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 034ad0204375d215963e0bce74aa5a9f38edfb9a68bf314ca0da499930b58d25
products:
  - Marketing Cloud Engagement
---
# Perform via WSProxy

Performs an action on a single item or several items of the same type in a single call.

## Syntax

`performItem(objectType, properties, action, options)`

`performBatch(objectType, properties, action, options)`

## Properties

The `performItem()` and `performBatch()` methods have the properties listed in this table.

| Name         | Type            | Description                                                                                                                              |
| ------------ | --------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `objectType` | String          | Required. The object type to perform the action on, such as `EmailContentCheck`.                                                         |
| `properties` | Object or Array | Required. The properties to set on the `APIObject` in the request. For `performBatch()`, an array of objects instead of a single object. |
| `action`     | String          | Required. The action to perform, such as `Start`.                                                                                        |
| `options`    | Object          | The properties to set in the SOAP `PerformOptions` object.                                                                               |

## Example: Perform a Content Check

This example uses the `EmailContentCheck` SOAP object to perform a content check on an email with an `ID` of `7838`.

```js
var prox = new Script.Util.WSProxy();
var action = "Start";
var props = {
  Email: {
    ID: 7838,
  },
};
var opts = {};
var data = prox.performItem("EmailContentCheck", props, action, opts);
```

In both single and batch operations, the results contain four properties: `Status`, `StatusMessage`, `RequestID`, and `Results`. The `performItem()` method returns one item, and the `performBatch()` method returns one item for each object that you pass to the method.

```json
{
  "Status": "OK",
  "StatusMessage": "",
  "RequestID": "fb768ddc-6670-4183-8b9d-4f0d5518bb2e",
  "Results": [...]
}
```
