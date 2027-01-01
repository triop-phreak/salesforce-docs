---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9bbb5d59f1dda460b5f71ea52e06a8f501f73299a572ecab3b2eae2efc51ca82
title: Summaries of Program Participants and Benefit Disbursements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/prog_case_mgmt_prog_mgmt_summaries.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_prog_mgmt_summaries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee7ad0fdbceda9983f634c9eeb880626472538f700b0289ec4a628c204c19bc9
description: On a Program or Benefit, get a quick view of the participation and disbursements on a program and include the summary fields in your reports. These counts are updated when the Data Processing Engine definition jobs run. Work with your Salesforce admin to schedule these runs to regularly update the counts. For a real-time count, ask your Salesforce admin to manually trigger the run.
products:
  - Industry Solutions
  - Education
  - Nonprofit
  - Public Sector
release: "264"
---
# Summaries of Program Participants and Benefit Disbursements

On a Program or Benefit, get a quick view of the participation and disbursements on a program and include the summary fields in your reports. These counts are updated when the Data Processing Engine definition jobs run. Work with your Salesforce admin to schedule these runs to regularly update the counts. For a real-time count, ask your Salesforce admin to manually trigger the run.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Education Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_prog_mgmt_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Program Management. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

The summary fields on a program show you the total program participants and how many are active. In addition, get a quick overview of how many benefits were distributed for that program the previous year, year to date, and month to date.

![Screenshot of Program record with Program Participants and Benefit Disbursement summary information.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-program_case_management-264-0-0-production-enus/8f23355f-d41d-40a1-996a-f943fbf3e4d3/program_case_management/images/prog_case_mgmt_prog_mgmt_quickcount_program.png)

#### See Also

- [Configure and Schedule Program and Benefit Summary Calculations](https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_prog_mgmt_summary_calc.htm&release=264.0.0&type=5 "To summarize program participation and benefit disbursement data, Program Management provides three Data Processing Engine definition templates. Use the Data Processing Engine to calculate attendance rates and to transform and summarize program enrollment and benefit disbursement data into new records. Clone, customize, and activate these templates. The Program Management Data Processing Engine Definitions are not scheduled to run automatically by default. To run them on a schedule, create a schedule-triggered flow.")
- [Validation Rules, Report Types, and Reports for Program Management](https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_prog_mgmt_rules_reports.htm&release=264.0.0&type=5 "To enforce good practices and consistency when you enter data, add validation rules. To analyze your Program Management data, create report types and reports.")