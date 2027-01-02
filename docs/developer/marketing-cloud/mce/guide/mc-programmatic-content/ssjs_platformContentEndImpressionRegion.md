---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5464ee68c762991c274d621209d489af1cd1c26649093d4abdf8228f1a6d9f04
title: Platform.Function.EndImpressionRegion()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformContentEndImpressionRegion.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformContentEndImpressionRegion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8beb83ac9cc0c01707a064eee84a3f1905987619fc358caaedc665a44877b1dd
products:
  - Marketing Cloud Engagement
---
# Platform.Function.EndImpressionRegion()

Ends an impression region in an email. Use impression regions to identify specific areas of content for reporting purposes.

## Syntax

`EndImpressionRegion(1)`

## Properties

| Ordinal | Type    | Description                                                                                                                                                                                  |
| ------- | ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1**   | Boolean | Indicates whether the function closes all nested impression regions. A value of `true` closes all nested impression regions. A value of `false` doesn't close all nested impression regions. |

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

The function returns `null`.

## See Also

- [BeginImpressionRegion()](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformContentBeginImpressionRegion.md)
