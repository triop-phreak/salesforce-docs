---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5d325aa149402801bd11125ece1cdbb5295e1dfb817b8c092888b6504a976433
title: MD5
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformUtilityMD5.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformUtilityMD5.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d0044858cea5abe55abccf568fa891e0f412b6477cff423b488da0d181587125
products:
  - Marketing Cloud Engagement
---
# MD5

Returns an MD5 hash for a string.

## Syntax

`Platform.Function.MD5(1, 2)`

## Function Properties

| Ordinal | Type   | Description                                                                                                                                           |
| ------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1**   | String | Required. The string to evaluate.                                                                                                                     |
| **2**   | String | The character set to use in the hash function. Possible values: <ul><li>`ascii`</li><li>`iso-8859-1`</li><li>`utf-8`</li><li>`windows-1252`</li></ul> |

## Example

This code example creates an MD5 hash of a subscriber's email address based on the UTF-8 character set.

```js
<script runat="server">
  var emailAddress = "acruz@example.com"; var hashedEmail =
  Platform.Function.MD5(emailAddress,"utf-8");
</script>
```

The function returns `43c73316552add95ce5adc47992be2e6`.
