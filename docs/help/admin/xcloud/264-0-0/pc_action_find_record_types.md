---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1dde06af54a50db32c2f9ae304162cb9d27e223996425eb9a8c9a2e44feeaa85
title: Partner Cloud | Find Record Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/pc_action_find_record_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.pc_action_find_record_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d08565bd152e8808d59e610d21df41b5592f17cc6c82f31061f9b101784eac9a
description: Retrieves all available record types that the partner user can use when creating a new lead. Use this action when a partner user creates a lead and wants to know which record types are available. This action returns a list of record type IDs, names, and descriptions for creating leads.
products:
  - Partner Cloud
  - Cross Cloud
release: "264"
---
# Partner Cloud | Find Record Types

Retrieves all available record types that the partner user can use when creating a new lead. Use this action when a partner user creates a lead and wants to know which record types are available. This action returns a list of record type IDs, names, and descriptions for creating leads.

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:33.33333333333333%"> <col style="width:66.66666666666666%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>API Name</strong></td><td class="slds-cell-wrap" style="vertical-align:top;">FindRecordTypes</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Loading Text</strong></td><td class="slds-cell-wrap" style="vertical-align:top;">Fetching record types</td></tr></tbody></table>

## Inputs

  
| **Label** | **API Name** | **Description** |
| --- | --- | --- |
| Object Name | objectName | The API name of the object to retrieve record types. |

## Outputs

  
| **Label** | **API Name** | **Description** |
| --- | --- | --- |
| Lead Record Types | leadRecordTypes | List of available lead record types with their details. Each record type includes recordTypeId (unique identifier for creating leads), name (display name), description (optional description), isActive (whether the record type is currently active), and isDefault (whether this is the default record type for the user). Use the recordTypeId field when creating a lead with a specific record type. |
| Verified Customer ID | verifiedCustomerId | The verified contact ID of a user. |
| Summary Message | summaryMessage | A list of available record types. |