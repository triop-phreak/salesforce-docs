---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b36231712bf3e9ad98daac7c6b73eb8403c47cd5be9b26a4fcf2fa212dd51b62
title: How Timesheets Work for Technicians
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_tmsht_how_timesheets_work_for_technicians.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_tmsht_how_timesheets_work_for_technicians.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 94d8d27ad16659b1f00375dc9f3bd12d0f0b90f7ed15bf4165834897422fd13f
description: Field technicians can review their timesheets, create new timesheets, copy approved timesheets, or delete timesheets.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# How Timesheets Work for Technicians

Field technicians can review their timesheets, create new timesheets, copy approved timesheets, or delete timesheets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions of Field Service Plus for Energy &amp; Utilities, and all editions of Asset Service Lifecycle Management</td></tr></tbody></table>

With automated timestamps for geolocation-based actions, technicians can spend less time while adding the required breakdown details. Using a custom record-triggered flow, administrators and supervisors can automate the creation of timesheets based on the service appointment status transitions.

Technicians can copy timesheets to save time, eliminate repetitive daily tasks, reduce errors, and focus on maintenance work.

Technicians can also maintain the accuracy of time records and reduce administrative overhead by using the delete functionality to quickly correct timesheet errors on their mobile device.

## Timesheets Default Validations

The Timesheets management app automatically validates these conditions.

- The timesheet must have at least one breakdown of time or timesheet entry.
- The timesheet entry start and end times can't be null.
- The first timesheet entry’s start time should match the timesheet’s start time. The last timesheet entry’s end time should match the timesheet’s end time.
- Timesheet entries can't overlap.