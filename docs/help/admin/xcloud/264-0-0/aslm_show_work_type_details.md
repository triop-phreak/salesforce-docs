---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d3e759c270b65f00fb38da8734f1dcadb929ff2314dfd532b46e21add442030
title: Show Work Type Details
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_show_work_type_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_show_work_type_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b66d9383ced5c34cb5c808326066e7081cbce5088cb24b8affe8fcb6c38fe0b5
description: View the details of work types and their associated Quote Line Items (QLIs) for a specific work source. You can also apply discounts to coverages from the QLI's discount field.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Show Work Type Details

View the details of work types and their associated Quote Line Items (QLIs) for a specific work source. You can also apply discounts to coverages from the QLI's discount field.

## Input Fields

These are the parameters to configure the work type for a Work Source.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Field Name</td><td class="slds-cell-wrap" style="vertical-align:top;">Description</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">WorkSource ID (mandatory)</td><td class="slds-cell-wrap" style="vertical-align:top;">Specifies the ID for the work types that's added or edited.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Manual Discount Enabled</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates whether to enable or disable manual discount dropdown.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Options for manual discount</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates the data for the manual discount options. This should be a JSON string containing a list of labels and their corresponding values for the dropdown.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Event Co-Relation ID</td><td class="slds-cell-wrap" style="vertical-align:top;">Specifies the ID to track produced or consumed events through LMS.</td></tr></tbody></table>

## Output Fields

None

## Published LMS Events and Triggers

These are the events and their trigger condition while configuring the work type.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Event Name</td><td class="slds-cell-wrap" style="vertical-align:top;">Trigger Condition</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">updatemanualdiscount</td><td class="slds-cell-wrap" style="vertical-align:top;">This event triggers after you select and apply a discount from the pop-up window.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">showtoast</td><td class="slds-cell-wrap" style="vertical-align:top;">This event triggers if you encounter an error in fetching the QLIs under the work source and quote.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">modalnavigation</td><td class="slds-cell-wrap" style="vertical-align:top;">This event triggers when you select Cancel or Add in the navigation pop-up.</td></tr></tbody></table>

## LMS Events Monitored

None