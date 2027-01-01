---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 74a0a4872c9576d8cbc2829a0351face65a99015ed6f385510b632dc09f79463
title: Managing Outcomes and Milestones for Enablement Programs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/enablement_milestone_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.enablement_milestone_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b447835493439b5505c311f482726fb3838600d4f7dfa7fa3ce9c4bea6c0fca
description: Assign measurable goals based on real, job-related activity in Salesforce to your Enablement users as part of a program. Specify an optional outcome that represents the program’s most significant and measurable goal. Add incremental milestones that represent smaller, bite-sized achievements on the way to the outcome. For an outcome and each milestone, select the Enablement measures that define the specific objects, fields, and field value criteria for the activity you want to track. When Enablement users start working toward an outcome or milestone, they see their progress in the flow of the program. You can track users’ progress with Enablement dashboards and reports.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Managing Outcomes and Milestones for Enablement Programs

Assign measurable goals based on real, job-related activity in Salesforce to your Enablement users as part of a program. Specify an optional outcome that represents the program’s most significant and measurable goal. Add incremental milestones that represent smaller, bite-sized achievements on the way to the outcome. For an outcome and each milestone, select the Enablement measures that define the specific objects, fields, and field value criteria for the activity you want to track. When Enablement users start working toward an outcome or milestone, they see their progress in the flow of the program. You can track users’ progress with Enablement dashboards and reports.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Enablement is available in <strong>Developer</strong> Edition with a limited number of add-ons. It is also available with Sales, Service, or the Salesforce Platform in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Einstein 1 Sales Edition</strong> Editions for an additional cost</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Enablement Lite is available with Sales in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Partner Enablement is available in <strong>Developer</strong> Edition with a limited number of add-ons. It is also available with Sales, Service, or the Salesforce Platform in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions for an additional cost. A <a href="https://help.salesforce.com/s/articleView?id=slack.prm_support_license_template.htm&amp;language=en_US" target="_blank">supported PRM add-on license</a> is required.</td></tr></tbody></table>

- **[Managing Enablement Measures for Outcomes and Milestones](https://help.salesforce.com/s/articleView?id=sales.enablement_milestone_measure.htm&release=264.0.0&type=5)**  
    Outside of Enablement programs, you create Enablement measures and specify the objects, fields, and field values you want to track. In programs, you specify the criteria for completing an outcome or milestone that references measures. For example, specify the target values to achieve or the number of records to evaluate. You can reuse measures across multiple programs or multiple milestones in the same program.
- **[Managing Composite Outcomes and Milestones](https://help.salesforce.com/s/articleView?id=sales.enablement_milestone_composite.htm&release=264.0.0&type=5)**  
    A composite goal in an Enablement program tracks Enablement users’ progress through multiple measures or objects, simultaneously. For example, you can create a composite milestone that tracks calls and meetings, which are types of Tasks and Events, respectively. Enablement admins create composite goals by associating multiple measures with an outcome or milestone, where each measure tracks a different source object with optional field filters and related objects. To aggregate the results of the measures in the goal, specify a calculation logic such as Add, Divide, or Percentage. As Enablement users start working toward an outcome or milestone, the aggregated measure result is compared against the target to track users’ progress. Users complete a goal when the measure result meets the target.

#### See Also

- [Outcomes, Milestones, and Measures](https://help.salesforce.com/s/articleView?id=sales.enablement_outcomes.htm&release=264.0.0&type=5 "Before you start assembling a program in Salesforce, identify your program goals, including the outcome you want users to achieve and the incremental milestones they complete along the way. And, learn how to define the criteria for measuring and tracking progress against your goals.")
- [Take Enablement Programs](https://help.salesforce.com/s/articleView?id=sales.enablement_program_complete.htm&release=264.0.0&type=5 "You can take Enablement programs when an Enablement admin assigns you to a program or shares a program with you for self-enrollment. Take an assigned program starting at 12 AM on the start date, or take a self-enrolled program anytime after you enroll.")