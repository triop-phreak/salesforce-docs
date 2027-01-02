---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0fc1cd5fb29bb8dfa4ee5824a6a640848c73b2d72789999828c30aefd6dd6406
title: RemoveCookie
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformClientBrowserRemoveCookie.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformClientBrowserRemoveCookie.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7ac6d491fb0b6d384b34fb8dbdbbf24ea144a04b5f17ffb16293ffcb0ec1b3ad
products:
  - Marketing Cloud Engagement
---
# RemoveCookie

## Overview

Removes the specified cookie

### Syntax

RemoveCookie(1)

### Function Properties



| Ordinal | Type   |              | Description                     |
| ------- | ------ | ------------ | ------------------------------- |
| **1**   | string | **Required** | Identifies the cookie to remove |

## Example

```
<script runat=server>
     Platform.Response.RemoveCookie("cookieName");
</script>
```
