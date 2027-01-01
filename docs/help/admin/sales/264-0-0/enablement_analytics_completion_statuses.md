---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a75d4ea3d26cfd5b5af89fffd82d9adef9ebd4362e623cfbd109f62904e7e424
title: Completion Statuses in Enablement Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/enablement_analytics_completion_statuses.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.enablement_analytics_completion_statuses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e0dd005dfa3ba038deb98de66d5cd382ce27a93e5dc443ababcf89baf2c821b0
description: Prebuilt Enablement reports and dashboards show status values for programs, outcomes, milestones, and exercises.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Completion Statuses in Enablement Analytics

Prebuilt Enablement reports and dashboards show status values for programs, outcomes, milestones, and exercises.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Enablement is available in <strong>Developer</strong> Edition with a limited number of add-ons. It is also available with Sales, Service, or the Salesforce Platform in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Einstein 1 Sales Edition</strong> Editions for an additional cost</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Enablement Lite is available with Sales in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Partner Enablement is available in <strong>Developer</strong> Edition with a limited number of add-ons. It is also available with Sales, Service, or the Salesforce Platform in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions for an additional cost. A <a href="https://help.salesforce.com/s/articleView?id=slack.prm_support_license_template.htm&amp;language=en_US" target="_blank">supported PRM add-on license</a> is required.</td></tr></tbody></table>

## Program Completion Statuses

 
| Completion Status | What the Status Tells You About the Program |
| --- | --- |
| Not started | Users have made no progress toward any program items, or the program’s start date is in the future. |
| On track | Users started the program and haven’t completed all program items, but the program’s due date is in the future. |
| Behind | Users started the program and haven’t completed all program items, but the program’s due date is in the past. |
| Completed on time | Users completed all program items before or on the program’s due date. |
| Completed late | Users completed all program items but at least one item was completed after the program’s due date. |

## Outcome and Milestone Completion Statuses

 
| Completion Status | What the Status Tells You About the Outcome or Milestone |
| --- | --- |
| Not completed | Users haven’t completed the outcome or milestone yet, but the item’s due date is today or in the future. |
| Behind | Users haven’t completed the outcome or milestone yet, but the item’s due date is in the past. |
| Completed on time | Users completed the outcome or milestone on or before the item’s due date. |
| Completed late | Users completed the outcome or milestone, but the item’s due date is in the past. |
| Overdue | Users haven’t completed the outcome or milestone, but the program due date is in the past. |
| No longer tracking | Users haven’t completed the outcome or milestone, and more than 30 days have passed after the program’s due date. |

In most cases, outcomes and milestones with the Behind or Overdue status are still tracked for up to 30 days after the program’s due date. Then, the status changes to No longer tracking, except in these two cases.

- The outcome or milestone uses an Einstein Conversation Insights (ECI) object, in which case progress is tracked only until the outcome’s or milestone’s due date.
- Your company contacted Salesforce Customer Support to change the number of days that milestones and outcomes are tracked beyond the program’s due date.

## Exercise Completion Statuses

 
| Completion Status | What the Status Tells You About the Exercise |
| --- | --- |
| Not completed | Users haven’t completed the exercise yet, but the exercise’s due date is today or in the future. |
| Behind | Users haven’t completed the exercise yet, but the exercise’s due date is in the past. |
| Completed on time | Users completed the exercise on or before the exercise’s due date. |
| Completed late | Users completed the exercise, but the exercise’s due date is in the past. |
| Overdue | Users haven’t completed the exercise, but the program’s due date is in the past. |

#### See Also

- [Considerations for Creating and Editing Measures](https://help.salesforce.com/s/articleView?id=sales.enablement_measures_considerations.htm&release=264.0.0&type=5 "Work with your business operations expert and other Enablement team members to carefully identify the objects and fields you want to use for tracking job-related activity. Before you start creating or editing measures, review how you can safely modify prebuilt measures or measures that are already used in published programs. See how you can preview measures, handle invalid measures, and create more elaborate measures using related and custom objects.")
- [Enablement Reports and Report Types](https://help.salesforce.com/s/articleView?id=sales.enablement_reports.htm&release=264.0.0&type=5 "Prebuilt reports are available for tracking users’ progress toward completing programs, milestones, exercises, and outcomes. If you want to create your own Enablement reports, several report types (also referred to as pre-designed custom report types) are also available.")