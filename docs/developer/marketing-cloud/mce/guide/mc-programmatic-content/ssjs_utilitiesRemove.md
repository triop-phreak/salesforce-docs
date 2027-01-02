---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d6c3b8cb603441812593d1b6b17663a234116e055d12e52ba5d7f2dd6fee5543
title: Remove
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_utilitiesRemove.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_utilitiesRemove.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7fd7066e71bbc139232b7d24d1c572855907a68f06e9d1e4566cfd3394ebe6ed
products:
  - Marketing Cloud Engagement
---
# Remove

## Overview

Removes the specified information from the HTTP header

### Syntax

Remove(1)

### Function Properties



| Ordinal | Type   |              | Description |
| ------- | ------ | ------------ | ----------- |
| **1**   | string | **Required** | Header name |

## Example

This sample code removes the From address from the HTTP header.

```
HTTPHeader.Remove("From");
```
