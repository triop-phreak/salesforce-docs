---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 40c5dc2d109522e943fd923b8b484955638f3fab3497ff5c3ddbc6c590b7e00e
title: ContentArea
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformContentContentArea.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformContentContentArea.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7466ff8f3c6a1d5fa514b2be12597da76e7871df69f1ab678c6083816c52aa4d
products:
  - Marketing Cloud Engagement
---
# ContentArea

Retrieve content from a specified content area.

## Syntax

ContentArea(1, 2, 3, 4)

## Function Properties



| Ordinal | Type    |              | Description                                                                                                                                                                   |
| ------- | ------- | ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1**   | numeric | **Required** | ID for content area                                                                                                                                                           |
| **2**   | string  |              | Impression region for content                                                                                                                                                 |
| **3**   | Boolean |              | Indicates whether a call proceeds if it fails to retrieve content. A value of true returns an exception and terminates the call. A value of false allows the call to proceed. |
| **4**   | string  |              | Default content to display if the call doesn't return content from the specified content area                                                                                 |

## Example

```
<script runat="server">
     var content = Platform.Function.ContentArea("123456","impressionRegion",false,"defaultContentHere");
</script>
```
