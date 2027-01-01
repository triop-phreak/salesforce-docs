---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a9fa9597713607c03f9910656135d175fbf0279488f7f3d9ac44192507633bcf
title: Facade.requestBatchNftDataAndWait()
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_ac_facaderequestbatchnftdatawait.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ac_facaderequestbatchnftdatawait.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 31d29fd4045d8db8f3508d61952afabee7b2bb84ae15944b5a83bcd0a80d1789
description: Performs a bulk named fetch trees (NFTs) request. This method completes after all the requested NFTs are processed.
products:
  - Consumer Goods
release: "264"
---
# Facade.requestBatchNftDataAndWait()

Performs a bulk named fetch trees (NFTs) request. This method completes after all the requested NFTs are processed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

A BatchNftRequest object, which contains the NFT download request information.

## Returns

A Promise that is rejected if an error occurs and is resolved if the request is processed completely.