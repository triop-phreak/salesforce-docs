---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0e221aca84b3485199ff2651dff1e6538822c601c34ec25f7ef8ce178ae02c3
title: Assign Record Types to Profiles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_assign_record_types_to_profiles.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_assign_record_types_to_profiles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 37dc509ab2f02dd06c7062f2fd6617d8e6e33aa501fe61380c0986e04fe7e03e
description: Assign record types to profiles that have the corresponding roles. For example, you can assign the Territory Manager Status record type to the bank manager Adam who is assigned the role of a territory manager.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Assign Record Types to Profiles

Assign record types to profiles that have the corresponding roles. For example, you can assign the Territory Manager Status record type to the bank manager Adam who is assigned the role of a territory manager.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. Select a profile.
    
    For example, if you want to assign a territory manager status record type, select a profile with the role of territory manager assigned to it.
3. Under Record Type Settings, for Shifts, click **Edit**.
    
    The record types available for that profile are listed in the Record Type Settings section.
4. From the Available Record Types list, select a record type. To move the selected record type to the Selected Record Types list, click **Add**.
5. If you select multiple records types, then under Default Record Type, select the default record type for the profile.
6. Save your changes.