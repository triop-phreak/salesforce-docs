---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a2fb0fedf06fd2731e5c5ae1f2e397926a152b476498128b591d8bb71f172bae
title: ContentArea
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_utilitiesContentArea.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_utilitiesContentArea.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 18ed9120b68339fd18b242ed17cfcb8fa971829cafbc7b69f1b40267dbe585b6
products:
  - Marketing Cloud Engagement
---
# ContentArea

## Overview

Returns the content stored in the content area specified by its ID

### Syntax

ContentArea(1, 2, 3, 4)

### Function Properties



| Ordinal | Type   |              | Description                                                        |
| ------- | ------ | ------------ | ------------------------------------------------------------------ |
| **1**   | string | **Required** | ID of specified content area                                       |
| **2**   | string | **Required** | Name of any impression region contained in content area            |
| **3**   | string | **Required** | Error message to deliver when the function can’t return content    |
| **4**   | string | **Required** | Content area to display when the function can’t find other content |

## Example

In this sample code, the variable gets the information from the specified content area. The content isn't written to the email or landing page you create. Instead, the content resides in the variable for use as any other string:

```
var myContent = ContentArea(12345);
```
