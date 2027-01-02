---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 00ce8789527a58f478d210aed3af9cf277715e68ef227deec84130d697c182e1
title: Remove
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_portfolioRemove.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_portfolioRemove.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 80260c0d84cfc109b0e13f50f18074d4b2fab118a619ce7f033908ba998428c1
products:
  - Marketing Cloud Engagement
---
# Remove

## Overview

Removes a previously initialized portfolio object

### Syntax

Remove()

## Example

This sample code deletes the portfolio object with the external key myPortfolioCK:

```
var portObj = Portfolio.Init('myPortfolioCK');
var status = portObj.Remove();
```
