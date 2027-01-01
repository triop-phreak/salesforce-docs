---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 64331cf1613af1304d711ab30cd5e60e2685f57ded7ea4abf08512b35dc57973
title: Timesheets and Labor Cost Optimization Design Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_tmsht_timesheets_labor_cost_optimization_design_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_tmsht_timesheets_labor_cost_optimization_design_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a27a6e8ec10a6efc9f65f40b474d7e5e58ec58b3114cf7ad14397169b33f78f
description: "Keep these design considerations in mind when you set up timesheets and labor cost optimization headlessly with AI tools. The initiate prompt matters: Setup timesheet alone can fail to find the correct endpoint. Use setup timesheets end-to-end."
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Timesheets and Labor Cost Optimization Design Considerations

Keep these design considerations in mind when you set up timesheets and labor cost optimization headlessly with AI tools. The initiate prompt matters: Setup timesheet alone can fail to find the correct endpoint. Use setup timesheets end-to-end.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions of Field Service Plus for Energy &amp; Utilities, and all editions of Asset Service Lifecycle Management</td></tr></tbody></table>

The agent checks for an existing Field Service mobile app configuration and creates one if needed, sets its status to Published, and assigns it to the Standard User profile. Confirm this doesn't conflict with an existing mobile app configuration in the org.