---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5bce307baf41771a5ba222243ef989893981424fdd10972bd0df524576114b76
title: Update
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_portfolioUpdate.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_portfolioUpdate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 05693f5aa6335b3fa625564e9be4effc3ad558f4dc3538c0197d0ef40902a570
products:
  - Marketing Cloud Engagement
---
# Update

## Overview

Updates the specified attributes of the specified Portfolio object

### Syntax

Update(1)

### Function Properties



| Ordinal | Type   |              | Description                               |
| ------- | ------ | ------------ | ----------------------------------------- |
| **1**   | string | **Required** | Attributes to change for Portfolio object |

## Example

This sample code updates the name attribute of the portfolio object to the specified value:

```
var portObj = Portfolio.Init('myPortfolioCK');
var status = portObj.Update({ DisplayName : "Updated SSJS Image"});
```
