---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81a7c2b5edccf795dec6a115082e025b79c2c2cb82c4a9a4e087b738edadb8e7
title: addItemChangedEventListener()
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_frameworkapi_model_additemchangedeventlistener.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkapi_model_additemchangedeventlistener.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1f61da88bb39ec8067d17e47da72fff1ee637141ff318f15c6ccca1c9dceefb0
description: This function registers an event handler and is used when a list item changed event is triggered.
products:
  - Consumer Goods
release: "264"
---
# addItemChangedEventListener()

This function registers an event handler and is used when a list item changed event is triggered.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

- List object name (host reference): String
- Item change event name: Triggered for batch
- Object: Host

## Example

The table shows the two forms the function has

 
| Form | Description |
| --- | --- |
| me.addItemChangedEventListener('loCheckInPayment',me.onCheckInItemChanged); | Parameters are list object name (host reference) and item change event name. |
| me.get('loCallAssetOverview').addItemChangedEventListener(me.onAssetSurveyChanged, me, 'loCallAssetOverview') | The getfunction of a list object precedes the addItemChangedEventListener function call. Parameters are item change event name, host, and list object name (host reference). |