---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0c86e374693814104ac7064ad524d7c18c5ff7ba1fd0976c9d564105b7bd5405
title: Verify Or Submit Timesheet Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_tmsht_verify_submit_timesheet_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_tmsht_verify_submit_timesheet_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b3ddef8e371882c5cba247c8501158d3a3a480bc291f581a6ccb1a192df76216
description: Use this agent action to initiate the verification or submission process for a timesheet.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Verify Or Submit Timesheet Action

Use this agent action to initiate the verification or submission process for a timesheet.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions of Field Service Plus for Energy &amp; Utilities, and all editions of Asset Service Lifecycle Management</td></tr></tbody></table>

Based on the response, the action determines whether the timesheet is sent for verification or directly for submission. The action requires the date of the timesheet to identify which record to process.

For example, a consultant has finished entering their time for the week and wants to submit it for approval. They ask the agent to submit the timesheet for a specific date. The agent triggers the process and returns a message confirming that the verification or submission has started, along with the updated status.

These are some examples of utterances that trigger this action.

- “Submit my timesheet for last Friday”
- “Verify my timesheet for October 30th”
- “I want to submit my hours for this week”
- “Can you verify and submit my timesheet for 2025-09-30?”