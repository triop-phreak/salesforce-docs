---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 651b001f07ed60c2f4083a093859979f1946571b93eaab2b68549b721bd4c490
title: EndImpressionRegion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_utilitiesEndImpressionRegion.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_utilitiesEndImpressionRegion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 47364ba986a9ddc2474f7be9c099acc4ce551230474ea9bc2f29d2da2bc1a4bf
products:
  - Marketing Cloud Engagement
---
# EndImpressionRegion

## Overview

Sets end of an impression region

### Syntax

EndImpressionRegion(1)

### Function Properties



| Ordinal | Type   |     | Description                                                         |
| ------- | ------ | --- | ------------------------------------------------------------------- |
| **1**   | string |     | Insert value of ClearAll to clear all impression region information |

## Example

This sample code ends the impression region. You do not need to specify the region.

```
BeginImpressionRegion("myImpressionRegion");
...
EndImpressionRegion(ClearAll);
```
