---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c4354723a41044fcabbf64c786b3fa653b137a8cf1f6b78ab77abef7c81a083
title: Display Work Estimation Quote Detail
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_lightning_web_component_display_work_estimation_quote_detail.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_lightning_web_component_display_work_estimation_quote_detail.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9bc67445c1248a8138130867e3f5dd9be3a57d5ddde0359f7359b35154dd5a2c
description: This LWC displays basic quote details and dynamically selects one of two layouts, showing an additional field if the quote is linked to a work order.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Display Work Estimation Quote Detail

This LWC displays basic quote details and dynamically selects one of two layouts, showing an additional field if the quote is linked to a work order.

## Input Fields

These are the parameters to configure component behavior and specify which record to show.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Field Name</td><td class="slds-cell-wrap" style="vertical-align:top;">Description</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Quote ID</td><td class="slds-cell-wrap" style="vertical-align:top;">Specifies the ID for which the details will be displayed.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Enable Loader</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates whether the component should show spinners during fetching of data.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Event Co-Relation ID</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates the ID to track the events produced and consumed during LMS.</td></tr></tbody></table>

## Output Fields

None

## Published LMS Events and Triggers

These are the parameters and their trigger condition for the records which are displayed.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Event Name</td><td class="slds-cell-wrap" style="vertical-align:top;">Trigger Condition</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">urlnavigation</td><td class="slds-cell-wrap" style="vertical-align:top;">This event triggers when you click the quote name or work order number hyperlink for the corresponding record ID.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">showtoast</td><td class="slds-cell-wrap" style="vertical-align:top;">This event triggers when there's an error fetching the quote details.</td></tr></tbody></table>

## LMS Events Monitored

None