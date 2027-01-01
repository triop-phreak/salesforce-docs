---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37b4e68d3361fdf3a2758989384945d5137e87308220a4170aa232a1ed3a4d6c
title: Facade.getBatchSfOnDemandDataAvailabilityAsync()
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_ac_facade.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ac_facade.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4ad53528c1ba9da28b37a66b1c734ae864f6eecc1dd5925e7090cd2d500cc4db
description: Looks for all the Named Fetch Trees within a BatchNftRequest object. Verifies whether the NFTs are available, downloaded, or pending download.
products:
  - Consumer Goods
release: "264"
---
# Facade.getBatchSfOnDemandDataAvailabilityAsync()

Looks for all the Named Fetch Trees within a BatchNftRequest object. Verifies whether the NFTs are available, downloaded, or pending download.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

A BatchNftRequest object, which contains the NFT download request information.

## Returns

A Promise, which resolves to the requested information.

## Example of Return Value

```
[{
  "nft": "NFT_Sales_Folder_Org_Unit",
  "ids": [{
  "id": "0014100000AQc2yAAD",
  "state": 1 // Possible states are: 0 - sync not initiated, 1 - sync in progress, 2 - sync completed
 }]
}]
```