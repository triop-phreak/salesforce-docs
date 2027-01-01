---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: baba667e5c68e19e9376fe7f1382131c4bfd566f1b666f498110444039f17672
title: Review Report Execution Information in Intelligence Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dat_view_report_execution_information.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dat_view_report_execution_information.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a35bf12dd1ce8b223d81279f56762a86c8aee2800860f7290c1eeb8c62b5cb4
description: When a report runs in Intelligence Reports for Engagement, you can see a list of all the report executions. Each time a report runs, a new job is executed and a new row appears in the list.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Review Report Execution Information in Intelligence Reports

When a report runs in Intelligence Reports for Engagement, you can see a list of all the report executions. Each time a report runs, a new job is executed and a new row appears in the list.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Intelligence Reports and Intelligence Reports Advanced</td></tr></tbody></table>

You can see the following information:

 
| Column | Description |
| --- | --- |
| Job ID | A system-generated ID. |
| Start Date | The starting date the data was queried. This date is defined when configuring the report. |
| End Date | The ending date the data was queried. This date is defined when configuring the report. |
| Source | The location where the job was triggered from, for example, manual. |
| Format | The export format of the report, either PDF or Excel. The format is defined when configuring the report. |
| Method | The delivery method, such as Email or FTP. The method is defined when configuring the report. |
| Reason | If the job fails, the report history includes a reason, for example, query validation. |
| Execution Start Date | The start time the job was executed. |
| Execution End Date | The end time the job was executed. |
| User | The name of the user who created the report. |