---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09089f0bbce44151eb600f091deb47db3e179b2474465b4b34a34c0318c87b24
title: List and Filter Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_lists_filters_data_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_lists_filters_data_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d82ace70128795a530f0be82df039f28490e3ffcef3c9bed2454f787981fb83c
description: Review the platform-managed objects that store and organize account-related data for the Lists and Filters experience. Because these objects don't appear in the Object Manager, you can create and manage their records only through the custom Lists and Filters user interface.
products:
  - Life Sciences
release: "264"
---
# List and Filter Objects

Review the platform-managed objects that store and organize account-related data for the Lists and Filters experience. Because these objects don't appear in the Object Manager, you can create and manage their records only through the custom Lists and Filters user interface.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud and the Life Sciences Cloud for Customer Engagement Add-On license</td></tr></tbody></table>

 
| Object | Description |
| --- | --- |
| LifeSciAccountListColumn | Represents information about the account columns selected or their supported direct relationship objects in account filters. |
| LifeSciAccountListMember | Represents information about account static lists and routines. |
| LifeSciAcctListFilterCrit | Stores the rules and conditions derived from the account object or its supported direct relationship objects to filter Life Sciences accounts. |
| LifeScienceAccountList | Represents the type of account list, such as a filter, static list, or routine. |
| LifeScienceAccountListObject | Represents the object referenced in the provider account list. |