---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa61bed893376c690aab84830d99d235dc5a7766400833def012280de6e40efa
title: Virtual Picklists
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cgre_mobile_app_virtual_picklists.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cgre_mobile_app_virtual_picklists.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 25e15720b03962719a77662c6680f0dcacaa7328e688b3d27c9755c6ad21b216
description: Define dynamic or standalone picklist values directly in the contract.
products:
  - Consumer Goods
release: "264"
---
# Virtual Picklists

Define dynamic or standalone picklist values directly in the contract.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Edition</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

```
<VirtualPicklist hasEmptyItem="true">
  <Value picklist="High"/>
  <Value picklist="Medium"/>
  <Value picklist="Low"/>
</VirtualPicklist>
```