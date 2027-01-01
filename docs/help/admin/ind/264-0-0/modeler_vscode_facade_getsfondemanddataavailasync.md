---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d90d59bef57b816bb4338ce0f5d96888061166b756b453b2a78b783e6b90b864
title: getSfOnDemandDataAvailabilityAsync(nftName, objectId)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_facade_getsfondemanddataavailasync.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_getsfondemanddataavailasync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ee0a32afa551543e1f469e9c2b5f7679a56b1cffcd9fccdb0c9de38212e1c50
description: Gets information about the download status of a Named Fetch Tree (NFT).
products:
  - Consumer Goods
release: "264"
---
# getSfOnDemandDataAvailabilityAsync(nftName, objectId)

Gets information about the download status of a Named Fetch Tree (NFT).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

`nftName`: Name of the named fetch Tree. For example, NFT\_Attachment/NFT\_Job\_Definition\_List/NFT\_Product\_Assortment/NFT\_Call\_Attachment.

`objectId`: The root ID for the NFT.

## Returns

- `result(promise)`: The API returns a promise. In case an error occurs, the promise is rejected. The result contains an integer as a value of NFT\_OBJECT\_STATE enum.
- If the record information isn’t available, the promise is resolved with an enum '0'.

The state of the NFT is returned in the following format:

 
| Value | State |
| --- | --- |
| 0 | False |
| 1 | True |
| 2 | In Progress |

## Example

```

Facade.getSfOnDemandDataAvailableAsync("NFT_Attachment", "0010Y00000HUYBsQCP")
.then(function (state) {
                            console.log("state="+state);// returns one of : {0,1,2,false}          
              }, (error) => {
                            console.log("error="+error);
              });
```