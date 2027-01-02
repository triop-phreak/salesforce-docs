---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 14c78a27f61fb8b58fef18a820876147f2b54fbb68aaa906dfd8476bdeee734d
title: Write
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformClientBrowserWrite.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformClientBrowserWrite.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4928e775a32671f0c30cdf94ee2f9a89a6405e786747868be425f06fe4ba1994
products:
  - Marketing Cloud Engagement
---
# Write

## Overview

Writes a string value to the response sent to the browser. This function doesn't wrap links for tracking in email messages.

### Syntax

Write(1)

### Function Properties



| Ordinal | Type   |              | Description               |
| ------- | ------ | ------------ | ------------------------- |
| **1**   | string | **Required** | Value written to response |

## Example

```
<script runat=server>
     Platform.Response.Write('Sample text contained in a JavaScript block.\r\n\r\n');
</script>
```
