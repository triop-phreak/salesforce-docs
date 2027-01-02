---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fecd6ad6f3a24431f41129379e608015419bb8908496801e9c00244941164ea8
title: ContentBlockByID
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformContentContentBlockByID.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformContentContentBlockByID.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0226f4e17c9b400fbecdb1757ce2833fafc7e5bb7ef38763601c58037f704804
products:
  - Marketing Cloud Engagement
---
# ContentBlockByID

## Overview

Retrieve content from a specified content block in Content Builder

### Syntax

ContentBlockByID(1, 2, 3, 4)

### Function Properties



| Ordinal | Type    |              | Description                                                                                                                                                                   |
| ------- | ------- | ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1**   | string  | **Required** | ID for content block                                                                                                                                                          |
| **2**   | string  |              | Impression region for content                                                                                                                                                 |
| **3**   | Boolean |              | Indicates whether a call proceeds if it fails to retrieve content. A value of true returns an exception and terminates the call. A value of false allows the call to proceed. |
| **4**   | string  |              | Default content to display if the call doesn't return content from the specified content area                                                                                 |

## Example

```
<script runat="server">
     var content = Platform.Function.ContentBlockByID("12345","impressionRegion",false,"defaultContentHere");
</script>
```
