---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2b5d0e0f20e35b2bcf9d5c53af4b299391aaefaa1aaa4c242cfdb1858fc165db
title: Add
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_portfolioAdd.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_portfolioAdd.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 659eb697065ba9970933954c3292b4ef6fa7bf2167c6a01abb284f534a6bbba5
products:
  - Marketing Cloud Engagement
---
# Add

## Overview

Adds a new content area to your account and returns an initialized object

### Syntax

Add(1)

### Function Properties



| Ordinal | Type   |              | Description                                                          |
| ------- | ------ | ------------ | -------------------------------------------------------------------- |
| **1**   | object | **Required** | JSON object containing parameters associated with a Portfolio object |

## Example

This sample code adds a new portfolio object to the Portfolio folder specified by CategoryID.

```
var newPortfolio = {
    DisplayName : "SSJS Portfolio Object",
    CustomerKey : "myPortfolioCK",
    CategoryID: 12345,
    FileName : "logo.png",
    FileLocation : "http://www.example.com/Portals/0/images/global/logo_main.png"
};

var status = Portfolio.Add(newPortfolio);
```
