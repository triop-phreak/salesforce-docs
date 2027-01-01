---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a12c1b5957c7a395a63463ce5ef190f7990244cfaa44a8393ebac3f087302623
title: How Timesheets Management Works
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_tmsht_how_timesheets_management_works.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_tmsht_how_timesheets_management_works.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 09d2863238288cb08f1827cd3983ba218be1521f81db6b56ae291dbda363ae1b
description: Use the Timesheets Management app to efficiently review and approve technicians’ work hours. Improve the accuracy of your financial processes by using the approved timesheet data to calculate employee pay and client billing. To make informed decisions and strategic plans, supervisors can generate reports from the aggregated timesheet data. Crew leaders can submit their own hours and those of their crew members, and monitor their submitted timesheet status, all within the web browser.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# How Timesheets Management Works

Use the Timesheets Management app to efficiently review and approve technicians’ work hours. Improve the accuracy of your financial processes by using the approved timesheet data to calculate employee pay and client billing. To make informed decisions and strategic plans, supervisors can generate reports from the aggregated timesheet data. Crew leaders can submit their own hours and those of their crew members, and monitor their submitted timesheet status, all within the web browser.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions of Field Service Plus for Energy &amp; Utilities, and all editions of Asset Service Lifecycle Management</td></tr></tbody></table>

## Access to the Timesheets Module

Feature access in the Timesheets module varies by user roles and permissions. Organizations use permission sets to control user access and actions.

Field technicians can access timesheet functions on the Salesforce Field Service (SFS) Mobile App to log hours and manage records on the go. Field technicians can view the timesheet summary and review their timesheets and timesheet entries. If the two-step submission process is enabled, they can verify their timesheets before submission and also verify if the automatically assigned details are accurate.

Supervisors can review and approve timesheets for their team. Crew leaders can submit timesheets for themselves and view timesheets for their crew.

## Timesheet Status Definitions

Timesheet statuses track the progress of a timesheet through its lifecycle, from initial creation to final approval or rejection. Each status indicates where the timesheet is in the review process and what actions are required next.

- **New:**The timesheet is created but the employee or crew leader is yet to submit it.
- **Submitted:** The employee or crew leader has submitted the timesheet for review and approval.
- **Approval Pending:** The timesheet is submitted and is awaiting review and action (approval or rejection) by the supervisor.
- **Error**: The timesheet can’t be approved due to some validation errors.
- **Approved:** The Supervisor has reviewed the timesheet and has approved the recorded work hours.
- **Rejected:** The Supervisor has reviewed the timesheet and has found discrepancies or issues, requiring corrections.
- **Verification Pending:** The supervisor hasn't yet verified the timesheet.
- **Verified:** The supervisor has verified the timesheet.
- **Verification Failed:** The supervisor verified the timesheet and there are some errors.