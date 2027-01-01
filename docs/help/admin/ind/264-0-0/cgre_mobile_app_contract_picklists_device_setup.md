---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7755b375c27f3fcf68c622e9604d370231b01be6906f91097130693216d28950
title: Deploy and Test on a Fresh Device Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cgre_mobile_app_contract_picklists_device_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cgre_mobile_app_contract_picklists_device_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be0c43e1d9e39597a9a482eb6a04100de4cf561ae0e49d677754c48dc2bfd22f
description: Verify contract-driven dropdown values after a fresh app installation or device reinitialization.
products:
  - Consumer Goods
release: "264"
---
# Deploy and Test on a Fresh Device Setup

Verify contract-driven dropdown values after a fresh app installation or device reinitialization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Edition</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

1. Execute a sync on a fresh app installation or re-initialized device.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_execution_on_core-264-0-0-production-enus/4f5bdb53-0aec-42e6-b78a-03c94cba4e42/images/icon_note.png)
    
    Note The data structure still syncs, but row data downloads are stopped, and values populate directly from Domains.xml.
2. Verify that dropdowns populate as expected.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_execution_on_core-264-0-0-production-enus/4f5bdb53-0aec-42e6-b78a-03c94cba4e42/images/icon_note.png)
    
    Note If dropdowns are empty, confirm that **Sync Object Data** is turned off for the **Mobile App Picklist Repository** row.