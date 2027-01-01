---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6db584ad273c8d20e68cbe5ab8d616b82882ed4e0e7ddff0795c28e607b21c3
title: isSfOnDemandDataAvailabilityAsync(nftName, objectId)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_facade_issfondemanddataavailasync.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_issfondemanddataavailasync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 84febfe4e8f7b393646574c7e7fccb12c02cc8f8cb0168411812b29a3be15f88
description: Checks the download status of a Named Fetch Tree (NFT).
products:
  - Consumer Goods
release: "264"
---
# isSfOnDemandDataAvailabilityAsync(nftName, objectId)

Checks the download status of a Named Fetch Tree (NFT).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

`nftName`: Name of the named fetch Tree. For example, NFT\_Attachment/NFT\_Job\_Definition\_List/NFT\_Product\_Assortment/NFT\_Call\_Attachment.

`objectId`: The root ID for the NFT.

## Returns

- `result(promise)`: The API returns a promise. In case an error occurs, the promise is rejected. The result contains a boolean value (`True`/`False`).
- If the record information isn’t available, the promise is resolved with a boolean `false`.

## Example

```

Facade.isSfOnDemandDataAvailableAsync("NFT_Attachment", "0010Y00000HUYBsQCP").then(function (state) {
                     console.log("state="+state);// retuens one of : {true, false}
          }, (error) => {
                     console.log("error="+error);
          });
```