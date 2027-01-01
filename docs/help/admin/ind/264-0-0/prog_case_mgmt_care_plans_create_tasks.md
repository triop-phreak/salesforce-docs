---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7bd0ac45ed917cc4407cd9eec4738116ca12e23dfde480408044a2cdcacbd6cf
title: Create Care Plan Tasks
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/prog_case_mgmt_care_plans_create_tasks.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_care_plans_create_tasks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc17232a34cd5a15a3348cc906aa892ab55d23d65efd7db5f13e89ff3c06ee2e
description: Keep staff members and the individuals that you support accountable and on track by adding tasks to the benefits and goals in a care plan.
products:
  - Industry Solutions
  - Education
  - Nonprofit
  - Public Sector
release: "264"
---
# Create Care Plan Tasks

Keep staff members and the individuals that you support accountable and on track by adding tasks to the benefits and goals in a care plan.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Education Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_care_plans_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Care Plans. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

Care plan tasks span a range of chores and can be assigned to case participants or to staff members such as caseworkers and case managers. For participants, tasks include actions such as signing up for counseling and reporting their attendance back to caseworkers. For staff members, tasks include actions such as completing intake documentation and scheduling check-ins with clients. Staff members see the tasks when they create care plans based on a template, and can easily update task statuses when they meet with clients.

To assign tasks to a care plan, create an action plan template whose target object is Care Plan, and add repeatable tasks to the template. Then, assign the action plan template to the appropriate care plan template. When you create a care plan from a care plan template that includes tasks, the care plan also includes the tasks.

You can also create action plan templates for benefit assignments and goal assignments, add tasks to the action plan template, and then assign the template to a benefit or goal definition. When you add a goal definition or benefit with a task to a care plan, the care plan also includes the task.

For instructions on how to create an action plan template with tasks, see [Track Tasks and Documents by Using Action Plan Templates with Program and Case Management.](https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_prog_mgmt_tasks_docs.htm&release=264.0.0&type=5 "Use action plan templates to define repeatable tasks and checklists to help clients and staff stay focused and productive. For example, create tasks to meet the documentation requirements or necessary approvals for your programs and benefits, or for clients to check in with their caseworker on the goals in their care plan. After you create a template that includes tasks and checklist items, publish it and assign it to the appropriate record to create those repeatable tasks from the record.")

![Screenshot showing a task for a counseling benefit on an action plan template record.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-program_case_management-264-0-0-production-enus/8f23355f-d41d-40a1-996a-f943fbf3e4d3/program_case_management/images/prog_case_mgmt_action_plan_template_task.png)