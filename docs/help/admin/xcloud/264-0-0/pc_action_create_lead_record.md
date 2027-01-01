---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f1776b91d22154d68dabacc5796d24555bd7824259ab9e3c386e70fb699ae0c2
title: Partner Cloud | Create Lead Record for Deal Registration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/pc_action_create_lead_record.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.pc_action_create_lead_record.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 85b1e5ac6e8f006698375c602ac7f684618945775e84952a7da3c26748c8610c
description: Creates a lead record when a partner user initiates the deal registration process.
products:
  - Partner Cloud
  - Cross Cloud
release: "264"
---
# Partner Cloud | Create Lead Record for Deal Registration

Creates a lead record when a partner user initiates the deal registration process.

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:33.33333333333333%"> <col style="width:66.66666666666666%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>API Name</strong></td><td class="slds-cell-wrap" style="vertical-align:top;">CreateLeadRecordForDealRgstr</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Loading Text</strong></td><td class="slds-cell-wrap" style="vertical-align:top;">Creating a lead</td></tr></tbody></table>

## Inputs

  
| **Label** | **API Name** | **Description** |
| --- | --- | --- |
| Lead Record | leadRecord | The Lead record that is created for Deal Registration. It includes field values that are collected from the partner user. Don't include LeadSource or Status. The values for these fields are automatically set to Partner and New. |

## Outputs

  
| **Label** | **API Name** | **Description** |
| --- | --- | --- |
| Record ID | recordId | The Record ID of the lead that was created. |