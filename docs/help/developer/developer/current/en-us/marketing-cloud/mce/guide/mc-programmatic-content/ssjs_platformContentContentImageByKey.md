---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e3692a25968b63497551de37bd4491ec245025b520b1f3822279b0653d942a49
title: ContentImagebyKey
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformContentContentImageByKey.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformContentContentImageByKey.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3279317b2d9d9e29a25bacdc476923cd3060eec8520a5732298164d299358165
products:
  - Marketing Cloud Engagement
---
# ContentImagebyKey

Returns an `<img>` tag that includes the path to an image from Content Builder in the `src` property. This function requires a fallback content key to use when the specified image key doesn't exist.

## Syntax

`ContentImagebyKey(1, 2)`

## Properties

| Ordinal | Type   | Description                                                                                |
| ------- | ------ | ------------------------------------------------------------------------------------------ |
| **1**   | string | Required. The external key of the image to return.                                         |
| **2**   | string | Required. The external key of a fallback image to use if the key in ordinal 1 isn't found. |

## Example

```js
<script runat="server">
  var content = Platform.Function.ContentImagebyKey("myImageKey","defaultImageKey");
</script>
```
