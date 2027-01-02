---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8a7fe0b3808c19cfd50a526654e0d5c0ea54d84b7fc0bed9f046cbee43b1bc61
title: ContentImagebyID
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformContentContentImageByID.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformContentContentImageByID.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 868911b7c557e919de4014ff029cfe036d3fd4e907422d9a5666dbbeb7a93bc2
products:
  - Marketing Cloud Engagement
---
# ContentImagebyID

Returns an `<img>` tag that includes the path to an image from Content Builder in the `src` property. This function requires a fallback ID to use when the specified image ID doesn't exist.

## Syntax

`ContentImagebyID(1, 2)`

## Properties

| Ordinal | Type   | Description                                                                           |
| ------- | ------ | ------------------------------------------------------------------------------------- |
| **1**   | string | Required. The ID of the image to return.                                              |
| **2**   | string | Required. The ID of a fallback image to use if the image ID in ordinal 1 isn't found. |

## Example

```js
<script runat="server">var content = Platform.Function.ContentImagebyId("12345","56789");</script>
```
