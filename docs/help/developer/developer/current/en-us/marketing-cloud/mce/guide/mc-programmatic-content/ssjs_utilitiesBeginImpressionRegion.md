---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4e13d232f75b79ee2841d21784497ca95d782b1e8a5ae91656dace943d487d57
title: BeginImpressionRegion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_utilitiesBeginImpressionRegion.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_utilitiesBeginImpressionRegion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1198fe26c2de9fe47ef4cf56f31e60df7e8ec9de8cb3b2c51d7c5c1e6b8421ad
products:
  - Marketing Cloud Engagement
---
# BeginImpressionRegion

## Overview

Sets beginning of an impression region

### Syntax

BeginImpressionRegion(1)

### Function Properties



| Ordinal | Type   |              | Description                   |
| ------- | ------ | ------------ | ----------------------------- |
| **1**   | string | **Required** | Name of the impression region |

## Example

The sample code below starts the specified impression region.

```
BeginImpressionRegion("myImpressionRegion");
```
