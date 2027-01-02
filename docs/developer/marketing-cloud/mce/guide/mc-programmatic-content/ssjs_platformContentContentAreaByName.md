---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 97b694839f9f5ec57d646e11df8465cd47ef07cc5709b47659062084936b475f
title: ContentAreaByName
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformContentContentAreaByName.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformContentContentAreaByName.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 375a9b47c8c8623dcf4b1bb123ea9fd81d0ecd1678728f26f2203c7b76641082
products:
  - Marketing Cloud Engagement
---
# ContentAreaByName

Retrieve content from a specified content area.

## Syntax

ContentAreaByName(1, 2, 3, 4)

## Function Properties



| Ordinal | Type    |              | Description                                                                                                                                                                   |
| ------- | ------- | ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1**   | string  | **Required** | Name of content area                                                                                                                                                          |
| **2**   | string  |              | Impression region for content                                                                                                                                                 |
| **3**   | Boolean |              | Indicates whether a call proceeds if it fails to retrieve content. A value of true returns an exception and terminates the call. A value of false allows the call to proceed. |
| **4**   | string  |              | Default content to display if the call doesn't return content from the specified content area                                                                                 |

## Example

```
<script runat="server">
     var content = Platform.Function.ContentAreaByName("My Content\\myContentArea","impressionRegion",false,"defaultContentHere");
</script>
```
