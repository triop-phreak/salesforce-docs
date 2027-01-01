---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 338139fc972e942854fb73f63a7c7a5ffbd632be39317038ab9d0639668207ba
title: Troubleshoot Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/rd_reports_troubleshoot.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.rd_reports_troubleshoot.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1808c5106e2e768bea27ecf88072734fa22b9387ec34d04a685879e24ecf9c3b
description: Use these tips to help solve problems that arise when you’re working with reports.
products:
  - Cross Cloud
release: "264"
---
# Troubleshoot Reports

Use these tips to help solve problems that arise when you’re working with reports.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Folder Sharing</td></tr></tbody></table>

1. **[Why can’t I run a report on a custom or external object?](https://help.salesforce.com/s/articleView?id=analytics.faq_reports_why_cant_report_on_custom_or_external_object.htm&release=264.0.0&type=5)**  
    Sometimes an object, its report types, or your access isn’t set up completely.
2. **[Why do my chart labels overlap?](https://help.salesforce.com/s/articleView?id=analytics.faq_reports_why_do_my_chart.htm&release=264.0.0&type=5)**  
    Sometimes the labels for your charts can overlap and be difficult to read. There can be too much data in the same space, or the segments or wedges of the chart can be too small.
3. **[Why doesn’t my report return any data?](https://help.salesforce.com/s/articleView?id=analytics.faq_reports_why_no_data.htm&release=264.0.0&type=5)**  
    Check with your administrator to make sure that you have access to the records you’re trying to report on. If you’re still not seeing any results in your report, try casting a wider net.
4. **[Why can't I see formula options in report builder?](https://help.salesforce.com/s/articleView?id=analytics.faq_reports_why_no_summary_formula_option.htm&release=264.0.0&type=5)**  
    If you can't see the **Add Formula** or **Add Summary Formula** option in the Fields pane of the report builder, add a row grouping to the report. (In Salesforce Classic, change your report format to summary, matrix, or joined.) Formulas require at least one row grouping.
5. **[Why doesn’t my report return the data I expect?](https://help.salesforce.com/s/articleView?id=analytics.faq_reports_why_doesnt_my_report.htm&release=264.0.0&type=5)**  
    Check your filters, groupings, fields, report type, and role or user hierarchy to make sure that you are asking the right questions of your data.
6. **[Why am I getting an “obsolete report” error message?](https://help.salesforce.com/s/articleView?id=analytics.faq_reports_error_obsolete.htm&release=264.0.0&type=5)**  
    It’s possible that you’re trying to report on data that isn't available.
7. **[Why is an old role name appearing in the "role hierarchy" trail of my report?](https://help.salesforce.com/s/articleView?id=analytics.faq_reports_role_name_old.htm&release=264.0.0&type=5)**  
    Changes to role names aren't automatically updated in reports. To see the latest role name, change the Role name as displayed on reports field for the role record.
8. **[Why aren't middle names appearing in full name fields on reports?](https://help.salesforce.com/s/articleView?id=analytics.troubleshoot_reports_fullname_excludes_middlename.htm&release=264.0.0&type=5)**  
    If your org has **Enable Middle Names for Person Names** turned on, which adds a "Middle Name" field to standard objects like users, leads, and contacts, then you may notice that the "Full Name" field on reports excludes middle names.

#### See Also

- [Reports](https://help.salesforce.com/s/articleView?id=platform.platform_connect_considerations_reports.htm&type=5&language=en_US)