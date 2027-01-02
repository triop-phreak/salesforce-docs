---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 452f2b302bcae892d68392759a5e96c6040c9a9f577b42e7e8b9ae69f4d5c20b
title: ContentBlockByName
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformContentContentBlockByName.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformContentContentBlockByName.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 08c9f16735a93b4946443a66c0af3cb47318fe8cf6ade150768798564b9a3917
products:
  - Marketing Cloud Engagement
---
# ContentBlockByName

## Overview

Retrieve content from a specified content block in Content Builder. This function will only work with shared content in a business unit if it is shared using a shared folder.

### Syntax

ContentBlockByName(1, 2, 3, 4, 5)

### Function Properties



| Ordinal | Type    |              | Description                                                                                                                                                                                                                                                |
| ------- | ------- | ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1**   | string  | **Required** | Name of the content block to return, including the path within the my contents folder if necessary                                                                                                                                                         |
| **2**   | string  |              | Impression region for content                                                                                                                                                                                                                              |
| **3**   | Boolean |              | Indicates whether the function returns an error when the system can’t locate the specified content area or returns an invalid content area. A value of true returns an error. A value of false doesn't return an error.                                    |
| **4**   | string  |              | Default content to return if an error occurs and no error returns. This value defaults to an empty string.                                                                                                                                                 |
| **5**   | string  |              | Returns the status of the call. A value of 0 indicates the function found the content area and successfully rendered the content. A value of -1 indicates either no content or an invalid content area, so the function returns the default content value. |

## Example

```
<script runat="server">
var content = Platform.Function.ContentBlockByName("Content Builder\\Content One");
Platform.Response.Write(content);
</script>
```
