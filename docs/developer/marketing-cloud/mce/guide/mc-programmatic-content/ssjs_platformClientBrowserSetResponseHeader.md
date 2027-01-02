---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2d4ac589193ee23cedd1f997f2cc6a1bfc973eeae92de04fc70249cb7ef7c004
title: SetResponseHeader
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformClientBrowserSetResponseHeader.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformClientBrowserSetResponseHeader.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ac03d9baaaa9b2bbd78feeb19071b555001f85ccf53ad50d258fb7f5dc3aff36
products:
  - Marketing Cloud Engagement
---
# SetResponseHeader

## Overview

Sets the value of the specified platform or HTTP Response header

### Syntax

SetResponseHeader(1, 2)

### Function Properties



| Ordinal | Type   |              | Description             |
| ------- | ------ | ------------ | ----------------------- |
| **1**   | string | **Required** | Name of response header |
| **2**   | string | **Required** | Response header value   |

## Example

```
<script runat=server>
     Platform.Response.SetResponseHeader("headerName","headerValue");
</script>
```
