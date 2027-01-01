---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8fd5c26110b546b7c3c4bc343291e8bb29c047628b034154b8b774cf9d612597
title: Facade.requestSfDataOnDemandAsync(<nft name>, <array of nft ids>)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_ac_facaderequestsfdata.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ac_facaderequestsfdata.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 301a3048b3fe76aaeffef35f205480b68ee89cbe65fff60d8f1d076c373afbc7
description: When Consumer Goods offline mobile app is launched, the devices are synced and Consumer Goods Cloud Mobile App Framework automatically checks for and downloads new or modified tracked objects. A BoSfReplicationCallback.requestOnDemandDataAsync method is called to trigger the named fetch tree (NFT) sync. This method retrieves the IDs of all the mandatory NFTs and calls the Facade.requestSfDataOnDemandAsync method to request for NFT synchronization.
products:
  - Consumer Goods
release: "264"
---
# Facade.requestSfDataOnDemandAsync(<nft name>, <array of nft ids>)

When Consumer Goods offline mobile app is launched, the devices are synced and Consumer Goods Cloud Mobile App Framework automatically checks for and downloads new or modified tracked objects. A BoSfReplicationCallback.requestOnDemandDataAsync method is called to trigger the named fetch tree (NFT) sync. This method retrieves the IDs of all the mandatory NFTs and calls the Facade.requestSfDataOnDemandAsync method to request for NFT synchronization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

- nft name: Name of the NFT.
- array of nft ids: List of the NFT IDs.A BatchNftRequest object, which contains the NFT download request information.

## Returns

A Promise.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_note.png)

Note The implementation of this method is optional.