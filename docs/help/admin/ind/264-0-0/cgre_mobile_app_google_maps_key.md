---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c9a2bf456f89fdd17e7371ac774e33e39b3b16bb1f74013251b9602318c9c50
title: Manage Your Google Maps API Key in Consumer Goods Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cgre_mobile_app_google_maps_key.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cgre_mobile_app_google_maps_key.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c114acdf904aadbf6036917fb2b3c906a3465474d0627ae38327e3720204d55
description: Manage the org-level API key used by Retail Execution mapping and location services.
products:
  - Consumer Goods
release: "264"
---
# Manage Your Google Maps API Key in Consumer Goods Cloud

Manage the org-level API key used by Retail Execution mapping and location services.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Edition</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

Consumer Goods Cloud provides a centralized setting for authenticating Retail Execution apps with Google Maps. This dedicated interface lets you manage the API key that powers location and mapping services, such as visit planning and route visualization. The key flows directly to field reps upon login via a framework remote call for the Visit Map UI, Visit Guide Map, and Tour View (Agenda).

1. From Setup, in the Quick Find box, enter Google Maps API Key Settings, and then select **Google Maps API Key Settings** under Consumer Goods Cloud.
2. Enter your key into the required input field to store it securely at the org level.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_execution_on_core-264-0-0-production-enus/4f5bdb53-0aec-42e6-b78a-03c94cba4e42/images/icon_note.png)
    
    Note Manual entry is required. The system doesn't automatically migrate existing custom setting values.
3. Use the **Show/Hide API Key** toggle to reveal or mask the key value for security.
4. Update an existing key by replacing the stored value with a new one, and then save your changes.
5. Clear the stored value, and then confirm the action in the security prompt.