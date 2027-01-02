---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ceb717257a0745a4f242d3e467f8b1909bf773f6a8c83afc9cf9be1ad966fd1d
title: ContentBlockByKey
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformContentContentBlockByKey.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformContentContentBlockByKey.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 31f4f21f249a7b52dbdea3a969084b4ff33a62623b96de0d077a6a9e2e90ee01
products:
  - Marketing Cloud Engagement
---
# ContentBlockByKey

## Overview

Retrieve content from a specified content block in Content Builder

### Syntax

ContentBlockByKey(1, 2, 3, 4)

### Function Properties



| Ordinal | Type    |              | Description                                                                                                                                                                   |
| ------- | ------- | ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1**   | string  | **Required** | External key for content block                                                                                                                                                |
| **2**   | string  |              | Impression region for content                                                                                                                                                 |
| **3**   | Boolean |              | Indicates whether a call proceeds if it fails to retrieve content. A value of true returns an exception and terminates the call. A value of false allows the call to proceed. |
| **4**   | string  |              | Default content to display if the call doesn't return content from the specified content area                                                                                 |

## Example

```
<script runat="server">
     var content = Platform.Function.ContentBlockByKey("myExternalKey","impressionRegion",false,"defaultContentHere");
</script>
```
