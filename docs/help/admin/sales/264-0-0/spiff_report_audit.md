---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ea6a7dc3f860ee272c246f0d9ddd1788f5c7cf19044e77b980ec537931e37a8
title: Audit Report for Obligations in Salesforce Spiff
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_report_audit.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_report_audit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4cf62d1cfadc166df33bbc975b4c2fbd7a7ac98274575123459f4e9a5b6c2dc3
description: Gather all the essential data you need to audit obligations in Salesforce Spiff with the Audit Report template. The report includes the frozen status of obligation lines, the last calculation time stamp, statement error date, and more. Add columns from the Audit Report template to any custom obligation report. You can also customize the template by adding any field available in a typical obligation report.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Audit Report for Obligations in Salesforce Spiff

Gather all the essential data you need to audit obligations in Salesforce Spiff with the Audit Report template. The report includes the frozen status of obligation lines, the last calculation time stamp, statement error date, and more. Add columns from the Audit Report template to any custom obligation report. You can also customize the template by adding any field available in a typical obligation report.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

By default, the report shows data for obligations from the current period. As with all custom reports, use the left panel to filter the report by period, plan, rep, rule, or team. Obligations records are outputs from a specific period, plan, rule, and rep.

![Audit Report for Obligations](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_report_audit.png)

The table includes these columns.

- Statement ID and period
- Rep
- Frozen state and frozen date
- The date and time when the statement was last calculated
- The date and time when the statement had an error, if applicable
- The payout rule that calculated the obligation
- The ID and name of the Deal or Opportunity object related to the payout rule, if the obligation is for a deal or opportunity
- The concatenated name of the rep, period, and rule of the obligation, if the obligation isn't for a deal or opportunity
- The commission amount calculated for the obligation for the period, plan, rule, and rep