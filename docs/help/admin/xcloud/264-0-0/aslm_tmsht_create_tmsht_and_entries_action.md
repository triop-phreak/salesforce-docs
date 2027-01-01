---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e8b8d7869e977c20cce48ebcdb0a5cb3d9303af829c100b554f446512ad1cb2d
title: Create Timesheets and Timesheet Entries Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_tmsht_create_tmsht_and_entries_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_tmsht_create_tmsht_and_entries_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d0163dbed053ff907e8878ac1f4971a24e86206a8db508a366286c68c2e808d
description: Use this agent action to create timesheets and timesheet entries for the user who launches the action.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create Timesheets and Timesheet Entries Action

Use this agent action to create timesheets and timesheet entries for the user who launches the action.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions of Field Service Plus for Energy &amp; Utilities, and all editions of Asset Service Lifecycle Management</td></tr></tbody></table>

This action creates the records for the current user and can't be performed on behalf of another user. The action requires a list of timesheet entries, where each entry must contain a start time, end time, and category.

For example, a field technician finishes their shift and needs to log their hours for the day. They provide the start and end times along with the category of work (for example, WorkTime, DriveTime). The agent then creates the corresponding timesheet and entries for that specific date.

These are some examples of utterances that trigger this action.

- “Create a timesheet for today with 8 hours of WorkTime”
- “Log my hours from 9 AM to 5 PM as WorkTime”
- “I need to add an entry for DriveTime from 8:00 AM to 9:00 AM”
- “Create a new timesheet entry for my shift”