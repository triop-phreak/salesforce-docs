---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6debe4550d05ed03101ee00f6c2b1836d9ef170420150bb6547d4c23609ec7bf
title: Creating a Timesheet Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_tmsht_creating_a_timesheet_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_tmsht_creating_a_timesheet_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cfbea8fa2c84ee87901d49d13400424556b6612985f9c2168768f30f98f85bd2
description: Create a template that field service technicians use to quickly create timesheets with a consistent format. You can then use the template to automatically create timesheets for technicians.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Creating a Timesheet Template

Create a template that field service technicians use to quickly create timesheets with a consistent format. You can then use the template to automatically create timesheets for technicians.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions of Field Service Plus for Energy &amp; Utilities, and all editions of Asset Service Lifecycle Management</td></tr></tbody></table>

To create templates of timesheets, you must set up Salesforce Scheduler. See [Manage Appointments with Salesforce Scheduler](https://help.salesforce.com/s/articleView?id=platform.ls_overview.htm&type=5&language=en_US).

Time sheet records are automatically created only for service resource records that have Resource Type set to Technician. If you have multiple technicians, you can assign the time sheet template to their profile to automatically create time sheet records for all of them.

See [Create Time Sheet Templates](https://help.salesforce.com/s/articleView?id=service.fs_create_timesheets.htm&type=5&language=en_US).