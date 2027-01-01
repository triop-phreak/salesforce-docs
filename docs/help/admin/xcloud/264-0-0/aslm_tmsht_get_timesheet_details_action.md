---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e089f0202c57d34579dbdc935c7b5705f7f6e4767f59c3b68a7cab673e5b621
title: Get Timesheet Details Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_tmsht_get_timesheet_details_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_tmsht_get_timesheet_details_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bae78d4445481c3d78fcfa000aa19413cf18f5d0a2c336c0ce3738144fc995d8
description: Use this agent action to retrieve detailed information about a timesheet, including its entries and any validation errors, for a specific date.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Get Timesheet Details Action

Use this agent action to retrieve detailed information about a timesheet, including its entries and any validation errors, for a specific date.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions of Field Service Plus for Energy &amp; Utilities, and all editions of Asset Service Lifecycle Management</td></tr></tbody></table>

The action returns the main timesheet record (with status and duration), a list of timesheet entries (with time ranges and categories), and a list of validation errors if any exist.

For example, an employee wants to check if their timesheet for the previous day was approved or if there are any errors preventing submission. They ask the agent to show the details for that date. The agent gets the status, lists the specific work entries, and highlights any validation errors that need correction.

These are some examples of utterances that trigger this action.

- “Show me my timesheet details for yesterday”
- “Do I have any errors on my timesheet for Monday?”
- “Get the status and entries for my timesheet on 2025-10-01”
- “Retrieve my timesheet information for today”