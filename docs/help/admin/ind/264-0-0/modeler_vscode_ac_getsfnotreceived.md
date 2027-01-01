---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d0a55a1f112eeaca2d9154c1449a98423ee07186e31fe92c2fd90e42899141b
title: getSfNotReceivedCountAsync(nftNameArray)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_ac_getsfnotreceived.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ac_getsfnotreceived.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 93d729571933a049be200fb6a2e98ee508fd04b9e70deb6f5141cff5331cc65f
description: Verifies the state of the named fetch trees (NFTs) in an array and returns a promise with the count of the NFTs pending download.
products:
  - Consumer Goods
release: "264"
---
# getSfNotReceivedCountAsync(nftNameArray)

Verifies the state of the named fetch trees (NFTs) in an array and returns a promise with the count of the NFTs pending download.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

nftNameArray: An array of NFT names.

## Returns

The number of open NFT requests.

## Sample Code

```
getSfNotReceivedCountAsync(nftNameArray)
.then(function(count)
     {
 console.log("number of items not received="+count);
      }, function(error){
  console.log("error getting pending items:"+error);
  });
```