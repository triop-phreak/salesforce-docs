---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d08dd7e4c3c66a38b5c9b6faf7df5a735dd244374da76706e04f31de22e6c1ea
title: Delete Records for Work Estimation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_delete_records_for_work_estimation.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_delete_records_for_work_estimation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 410961bd29f67f549ecd0ad36123bb7de50466475d67a81bad4adf05762ca2f5
description: Provides functions to cancel work orders and delete components from a quote, such as removing an entire work source or just the lines of a specific work type.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Delete Records for Work Estimation

Provides functions to cancel work orders and delete components from a quote, such as removing an entire work source or just the lines of a specific work type.

## Input Fields

These are the parameters for record deletion and update actions for work orders and QLIs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Field Name</td><td class="slds-cell-wrap" style="vertical-align:top;">Description</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Object Name (mandatory)</td><td class="slds-cell-wrap" style="vertical-align:top;">Specifies the object to be deleted or updated. Possible values are: workSource, workType, or workOrder.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Record ID</td><td class="slds-cell-wrap" style="vertical-align:top;">Specifies the work order ID to be updated or canceled. This only works with the workorder object name.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Record IDs</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates the list of IDs to be deleted. It only works with worksource with a single work source ID and with worktypes with multiple QLI IDs.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Updation Name</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates the work order name to be updated. It only works with the workorder object name.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Record Names</td><td class="slds-cell-wrap" style="vertical-align:top;">Specifies the name of the work types or work source to be deleted. It works with the worksource and worktype names.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Delete Related IDs</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates the related QLIs to be deleted. It works with the work source object name.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Enable Loader</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates whether the component ‌shows spinners during fetching the data.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Event Co-Relation ID</td><td class="slds-cell-wrap" style="vertical-align:top;">Specifies the ID to track produced or consumed events through LMS.</td></tr></tbody></table>

## Output Fields

None

## Published LMS Events and Triggers

These are the events and their trigger condition while deleting records and for the update actions performed on the work orders and QLIs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Event Name</td><td class="slds-cell-wrap" style="vertical-align:top;">Trigger Condition</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">removeworksource</td><td class="slds-cell-wrap" style="vertical-align:top;">This event triggers when you delete work source that has an object name value.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">removeworktypes</td><td class="slds-cell-wrap" style="vertical-align:top;">This event triggers when you select delete worktype that has the object name value.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">cancelworkorder</td><td class="slds-cell-wrap" style="vertical-align:top;">This event triggers when you select cancel work order and the workorder has the object name value.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">showtoast</td><td class="slds-cell-wrap" style="vertical-align:top;">This event triggers when an error occurs when fetching the QLIs under the work source and quote.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">modalnavigation</td><td class="slds-cell-wrap" style="vertical-align:top;">This event triggers when you select delete, cancel, or cancel a work order.</td></tr></tbody></table>

## LMS Events Monitored

None