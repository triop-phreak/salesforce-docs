---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6c162b7bf929fdd4301a83c139f78671f2d503ffff08e0d4420507383c70b96d
title: RemoveResponseHeader
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformClientBrowserRemoveResponseHeader.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformClientBrowserRemoveResponseHeader.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b9c4864a249cc470ca765bb1dfed35d2adbb0cadf30c2f39943d5869886fa160
products:
  - Marketing Cloud Engagement
---
# RemoveResponseHeader

## Overview

Removes the specified HTTP Response header

### Syntax

RemoveResponseHeader(1)

### Function Properties



| Ordinal | Type   |              | Description               |
| ------- | ------ | ------------ | ------------------------- |
| **1**   | string | **Required** | Response header to remove |

## Example

```
<script runat=server>
     Platform.Response.RemoveResponseHeader("headerName");
</script>
```
