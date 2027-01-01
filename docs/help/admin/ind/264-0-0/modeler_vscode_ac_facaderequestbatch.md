---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 230acecfd1f7f0b4dc6f2051110ee99e59926d6ab42d22bba6d263addf02230a
title: Facade.requestBatchNftDataAndContinue()
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_ac_facaderequestbatch.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ac_facaderequestbatch.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 143ea36c853bf1b3362c9522bab9960ea4110a70368656dc67a24543b52289e7
description: Performs a bulk Named Fetch Trees request. This method completes immediately and the NFT requests are handled in the backend.
products:
  - Consumer Goods
release: "264"
---
# Facade.requestBatchNftDataAndContinue()

Performs a bulk Named Fetch Trees request. This method completes immediately and the NFT requests are handled in the backend.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

A BatchNftRequest object, which contains the NFT download request information.

## Returns

A Promise that is rejected if an error occurs and is resolved if the request is processed completely.