---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e9cfe0852f88b984649d545c1b434799e238e473eb6a90d6c61290478426f82
title: Enablement Reports and Report Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/enablement_reports.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.enablement_reports.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 469099de0679fa847336b27896a2cd8506e8100d446c80ebae49667b907c08ed
description: Prebuilt reports are available for tracking users’ progress toward completing programs, milestones, exercises, and outcomes. If you want to create your own Enablement reports, several report types (also referred to as pre-designed custom report types) are also available.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Enablement Reports and Report Types

Prebuilt reports are available for tracking users’ progress toward completing programs, milestones, exercises, and outcomes. If you want to create your own Enablement reports, several report types (also referred to as pre-designed custom report types) are also available.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Enablement is available in <strong>Developer</strong> Edition with a limited number of add-ons. It is also available with Sales, Service, or the Salesforce Platform in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Einstein 1 Sales Edition</strong> Editions for an additional cost</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Enablement Lite is available with Sales in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Partner Enablement is available in <strong>Developer</strong> Edition with a limited number of add-ons. It is also available with Sales, Service, or the Salesforce Platform in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions for an additional cost. A <a href="https://help.salesforce.com/s/articleView?id=slack.prm_support_license_template.htm&amp;language=en_US" target="_blank">supported PRM add-on license</a> is required.</td></tr></tbody></table>

## Prebuilt Reports

Find prebuilt reports for different Enablement program types in separate folders. Prebuilt reports track program completion, exercise completion, milestone progress, and outcome progress. User progress data includes users that are assigned to programs and users who have self-enrolled. If Enablement analytics change, we update the prebuilt reports in a release with a new version. When the prebuilt analytics don’t change, the reports from the previous release remain the latest version. For example, if the analytics don’t change in Winter ’25, the reports in Enablement Dashboard Reports Summer ’24 folder remain the latest version. For Enablement Lite and full Enablement programs, analytics include reports that track responses for Feedback Request exercises.

## Report Types

These report types can be used to create custom reports. These report types are available when you create custom reports. See [Build Reports in Lighting Experience](https://help.salesforce.com/s/articleView?id=analytics.reports_build_lex.htm&language=en_US).

   
| Enablement Lite Report Type | Enablement Report Type | Partner Enablement Report Type | Description |
| --- | --- | --- | --- |
| Feedback Responses Release Name (Enablement Lite) | Feedback Responses Release Name | None | Report on the feedback delivered to users by their peers and managers via the Feedback Request exercise. Add details to your report such as assessment survey questions, ratings, short text responses, and the names of responders. |
| Program Definition Release Name (Enablement Lite) | Program Definition Release Name | None | Review your analytics with a program-like structure. See each program task, target day, results, and more directly in a report and dashboard. |
| Program Progress Release Name (Enablement Lite) | Program Progress Release Name | Program Progress Release Name (Partners) | Report on program progress. The overall program progress isn’t captured in this report. |
| Program Item Progress Release Name (Enablement Lite) | Program Item Progress Release Name | Program Item Progress Release Name (Partners) | Report on tasks like exercises, milestones, and outcome progress. Overall program progress isn’t captured in this report. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-enablement-264-0-0-production-enus/faa46196-3f54-49d8-8d7a-71a19e13e294/images/icon_note.png)

Note Partner Enablement programs don’t include Action Item, Feedback Request, and Trailhead exercise types.

#### See Also

- [View Reports for Enablement Lite Programs](https://help.salesforce.com/s/articleView?id=sales.enablement_lite_analytics.htm&release=264.0.0&type=5 "If you’re trying Enablement Lite, find analytics for your published programs by navigating directly to Reports and opening the appropriate folder. Enablement Lite doesn’t include a prebuilt dashboard like you get with full Enablement and doesn’t include the View Analytics button on program record detail pages.")
- [Completion Statuses in Enablement Analytics](https://help.salesforce.com/s/articleView?id=sales.enablement_analytics_completion_statuses.htm&release=264.0.0&type=5 "Prebuilt Enablement reports and dashboards show status values for programs, outcomes, milestones, and exercises.")
- [Build a Report in Lightning Experience](https://help.salesforce.com/s/articleView?id=analytics.reports_build_lex.htm&language=en_US)