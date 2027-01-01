---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 013d195fd0524b157ac227b22f09cc83e539900da3ec848af9d62bb0eaf760c0
title: Operate DRO Alongside OM and OM+
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_operate_dro_alongside_om_and_om.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_operate_dro_alongside_om_and_om.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a36b7784b37ba6866d84ff9665243dd1371b8b0538e7d6491dc8236ae9e49f9
description: "Managing technical inventory in common entities: Both the standard Order Management (OM) and the DRO system have the shared entity location for the technical inventory items. This location is an object called vlocity_cmt__InventoryItem__c. In OM Plus, the system stores the entity externally."
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Operate DRO Alongside OM and OM+

Managing technical inventory in common entities: Both the standard Order Management (OM) and the DRO system have the shared entity location for the technical inventory items. This location is an object called vlocity\_cmt\_\_InventoryItem\_\_c. In OM Plus, the system stores the entity externally.

### Required Editions

For more information, see Technical Inventory for OM and OM Plus and Inventory Items Technical Fields.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Edition.</td></tr></tbody></table>

- **[Configure the DRO Qualifier Interface](https://help.salesforce.com/s/articleView?id=ind.comms_configure_the_dro_qualifier_interface.htm&release=264.0.0&type=5)**  
    These steps explain how to verify or customize the logic that determines if an order qualifies for DRO processing.
- **[Set Up DRO Replacement Interface](https://help.salesforce.com/s/articleView?id=ind.comms_set_up_dro_replacement_interface.htm&release=264.0.0&type=5)**  
    These steps activate the system's specialized logic for DRO routing and order management.
- **[Set Up DRO Fallback Qualifier](https://help.salesforce.com/s/articleView?id=ind.comms_set_up_dro_fallback_qualifier.htm&release=264.0.0&type=5)**  
    These steps show the implementation of the DRO Fallback Qualifier.