---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 246983759b959ecdcf5b67cf3a324af896616829e2781818c310d51f6ca9db67
title: Create Record Types for Shift Statuses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_create_record_types_for_shift_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_create_record_types_for_shift_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8d639264d4e0021b3e8ec401821b53df683e46dd9d0f199ef8cd870e99f82d12
description: To make the required shift status options available for the roles that you created, create record types. For example, a service territory manager can create confirmed shifts or can create tentative shifts and then request the service resources to confirm them. For this process, you can create a record type called Territory Manager Status for the role of Territory Managers, and then select Tentative and Confirmed statuses. When territory managers create shifts, they can only view the Tentative and Confirmed options in the Status field.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Create Record Types for Shift Statuses

To make the required shift status options available for the roles that you created, create record types. For example, a service territory manager can create confirmed shifts or can create tentative shifts and then request the service resources to confirm them. For this process, you can create a record type called Territory Manager Status for the role of Territory Managers, and then select Tentative and Confirmed statuses. When territory managers create shifts, they can only view the Tentative and Confirmed options in the Status field.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. In Setup, click **Object Manager**, and then select the Shift object.
2. Click **Record Types**.
3. Click **New**.
4. Enter a record type label.
5. For the profiles to whom you want this record type to be available, select **Make Available**.
6. Click **Next**, and then save your changes.
7. Under Picklist Available for Editing, next to Status, click **Edit**.
8. From the Available Values list, select the required status options for the selected profiles. To move the options to the Selected Values list, click **Add**.
    
    For example, for territory manager roles, the selected values can be tentative and confirmed for them to create tentative and confirmed shifts. For service resource roles, the selected values can be confirmed and published to create confirmed shifts and publish the confirmed shifts.
9. From the Default dropdown list, select a default value for the shift status.
10. Save your changes.

- **[Assign Record Types to Profiles](https://help.salesforce.com/s/articleView?id=platform.ls_assign_record_types_to_profiles.htm&release=264.0.0&type=5)**  
    Assign record types to profiles that have the corresponding roles. For example, you can assign the Territory Manager Status record type to the bank manager Adam who is assigned the role of a territory manager.