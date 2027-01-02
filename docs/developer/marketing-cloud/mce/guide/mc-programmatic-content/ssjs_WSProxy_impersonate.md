---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 815ae41481a305331371e961f010ff9494465a80c501e3f5a001d859d700ead7
title: Impersonate a User with WSProxy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_WSProxy_impersonate.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_WSProxy_impersonate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 421db17f95b87ced3c92b9987fe97b00ca34e5fbfa7ed69c9dfe69f5b84abb82
products:
  - Marketing Cloud Engagement
---
# Impersonate a User with WSProxy

Impersonates a user or switches contexts by setting a `ClientId` object on the WSProxy object.

## Syntax

`setClientId(clientId)`

`resetClientIds()`

## Properties

The `setClientId` method has the property listed in this table. The `resetClientIds` method takes no properties.

| Name       | Type   | Description                                                                                                                                    |
| ---------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `clientId` | Object | Required. The fields and properties to set on the `ClientId` object. You can set any property that the WSDL defines for the `ClientId` object. |

## Example

This example sets both `ID` and `UserID` on the object. You can add multiple credentials to one WSProxy object, but most actions use only the first `ClientId` object that you set because they accept only one.

```js
var api = new Script.Util.WSProxy();
api.setClientId({ ID: 1234, UserID: 1234 });
```

To clear all set `ClientId` objects, use the `resetClientIds()` method. After you call this method, requests use the default credentials that the execution context determines.

```js
api.resetClientIds();
```
