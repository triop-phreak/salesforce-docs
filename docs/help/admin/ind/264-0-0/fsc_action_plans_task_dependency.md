---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f2d31a4eb6f6b2d0edc738189c37e2ac3a88dbd7ba8a54f77d97cbe16a8d6e6
title: Add Task Dependencies to Action Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_action_plans_task_dependency.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_action_plans_task_dependency.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0616a09cedb3487a1f225c932b789503eaa51a1dc2f0604520ab16391f6eb4a
description: Ensure that all tasks in an action plan are current and actionable by defining the prerequisite tasks that must be done prior to the successor tasks.
products:
  - Manufacturing
release: "264"
---
# Add Task Dependencies to Action Plans

Ensure that all tasks in an action plan are current and actionable by defining the prerequisite tasks that must be done prior to the successor tasks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Consumer Goods Cloud, Education Cloud, Financial Services Cloud, Government Cloud with Lightning Scheduler, Health Cloud, Manufacturing Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=action_plans_editions_permissions.htm&amp;language=en_US" target="_blank">View edition availability</a>.</td></tr></tbody></table>

Create dependencies when adding a task to an action plan template. Select one or more prerequisite tasks from the Available Tasks list to create finish-to-start dependencies from those prerequisite tasks to the task being created.

![The lifecycle of an action plan template.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-action_plans-264-0-0-production-enus/e68a87d6-2132-4c75-88b6-1804ce989254/action_plans/images/action_plans_prerequisites.png)

When an action plan is initially generated from the template, it creates only the tasks that have no dependencies. As prerequisite tasks get completed, their successor tasks are added to the plan.

You can edit the **Assigned To** field on a dependent task before its prerequisite tasks are complete. Assign resources to your plan upfront while the dependency logic stays intact. A successor task can start only after all its prerequisite tasks are complete.

A task can be dependent on up to three prerequisite tasks. A successor task is added to the action plan task list only after all its prerequisite tasks are completed.

A task can have up to 10 successor tasks. An action plan template can support a maximum of 24 task dependencies in a sequence. Be mindful of the task dependencies that you’re adding to an action plan template because that impacts the action plan creation time.

![The lifecycle of an action plan template.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-action_plans-264-0-0-production-enus/e68a87d6-2132-4c75-88b6-1804ce989254/action_plans/images/action_plans_task_list.png)

The Tasks list on the Action Plan Template page shows the prerequisites for each task. The Days to Complete value indicates the number of days to complete the task, and doesn’t include the days to complete the prerequisites.