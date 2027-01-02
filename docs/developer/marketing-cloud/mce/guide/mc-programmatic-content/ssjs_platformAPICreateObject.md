---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c5551116d15dfe74a0da43918a17c39471b4bc721e30c00fa0ed53f5e14a9a4f
title: CreateObject
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformAPICreateObject.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformAPICreateObject.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 802cbe787d7e8910993d57dff87a7ea412962fb64fac97d2c9b47a6be0a814f5
products:
  - Marketing Cloud Engagement
---
# CreateObject

Creates an API object. The function returns an API object, not a plain JavaScript object.

## Syntax

`CreateObject(1)`

## Function Properties

| Ordinal | Type   | Description                                     |
| ------- | ------ | ----------------------------------------------- |
| **1**   | String | Required. The name of the API object to create. |

## Example

This example creates an API object called `Subscriber`.

```js
<script runat="server">var newObject = Platform.Function.CreateObject("Subscriber");</script>
```

The function returns an API object.

## See Also

- [SetObjectProperty()](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformAPISetObjectProperty.md)
- [AddObjectArrayItem()](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformAPIAddObjectArrayItem.md)
