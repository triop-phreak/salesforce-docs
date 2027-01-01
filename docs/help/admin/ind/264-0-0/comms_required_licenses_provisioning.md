---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e6aec75ea719fb58073f6cd288eb06ae31ac05a7a16e25bfe4367b7a4137ee0
title: Required Licenses and Provisioning for CME - DRO Interoperabilty
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_required_licenses_provisioning.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_required_licenses_provisioning.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3ea38806721015999ddbf7be0f8af1dfb11d880021034190df0cce74ecf95529
description: The licenses for DRO setup in the CME managed package.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Required Licenses and Provisioning for CME - DRO Interoperabilty

The licenses for DRO setup in the CME managed package.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Edition.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note Contact your Account team and Salesforce admin to get the necessary licenses and turn on permissions for your organization.

Detailed list of required licenses:

- [Enable Permissions for Context Service Users](https://help.salesforce.com/s/articleView?id=ind.dro_enable_permission_for_users.htm&type=5&language=en_US)
- **Revenue Lifecycle Management Add-on**: The RevenueLifeCycleManagementAddon includes the DRO license.
- Clone the **Submit Transactions and Fulfillment User** and **Submit Transactions User** permission set to create a specialized permission set for fulfillment operations.
    
    - Within these sets, go to **Custom Object Permissions** and grant full CRUD (Create, Read, Update, and Delete) access to the **Fulfillment Request** and **Fulfillment Request Line** managed package entities.
    - After configured, assign these managed package-specific permission sets to the appropriate users to make sure that they have the necessary authorizations to manage fulfillment records.
    
    For more information see, [Enable Object Permissions in Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_objects_and_fields.htm&language=en_US) and [Permission Sets in Dynamic Revenue Orchestrator](https://help.salesforce.com/s/articleView?id=ind.dro_permission_sets_in_dynamic_revenue_orchestrator.htm&language=en_US).