---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7a7e268df0550c63b0e9bb7a58f7a661730668b7b56c9a14d9e2570ba00fee9c
title: Platform.Function.BeginImpressionRegion()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformContentBeginImpressionRegion.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformContentBeginImpressionRegion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 78b3bfd13590b30abe2ac1022ccc4fcdb4ec821889055ce1e009d1d252258dfb
products:
  - Marketing Cloud Engagement
---
# Platform.Function.BeginImpressionRegion()

Begin an impression region in an email. Use the impression regions to identify specific areas of content for reporting purposes.

## Syntax

`BeginImpressionRegion(1)`

## Properties

| Ordinal | Type   | Description                                 |
| ------- | ------ | ------------------------------------------- |
| **1**   | string | Required. A name for the impression region. |

## Example

This sample code begins an impression region named `mainBlock`, retrieves two content areas, and then ends the impression region.


```js
<script runat="server">
  Platform.Function.BeginImpressionRegion("mainBlock"); 
  
  var content = Platform.Function.ContentArea("123456"); 
  var moreContent = Platform.Function.ContentArea("789");
  
  Platform.Function.EndImpressionRegion("mainBlock");
</script>
```

## See Also

- [EndImpressionRegion()](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformContentEndImpressionRegion.md)
