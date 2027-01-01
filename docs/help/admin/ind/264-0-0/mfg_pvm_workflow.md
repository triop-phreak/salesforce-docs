---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5737db2bdbb3ffca6920ea04e5a8ce5bbc9e7a16f701102832ba029dc825ec8b
title: Partner Visit Management Workflow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_pvm_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_pvm_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c0ea4a1f08e82c27d0bf019cb294c209064b6a44a57584ae295318dfda7031c4
description: Using Partner Visit Management in Manufacturing Cloud, admins create the tasks to be performed during visits, specify their context, define the metrics to be captured, and create action plans. Sales managers create visits, assign field reps to visits, and associate action plans to visits. Field reps perform tasks and capture metrics during the visits.
products:
  - Manufacturing
release: "264"
---
# Partner Visit Management Workflow

Using Partner Visit Management in Manufacturing Cloud, admins create the tasks to be performed during visits, specify their context, define the metrics to be captured, and create action plans. Sales managers create visits, assign field reps to visits, and associate action plans to visits. Field reps perform tasks and capture metrics during the visits.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![The workflow of the Partner Visit Management feature in Manufacturing Cloud](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/pvm_workflow.png)

## Salesforce Admin Workflow

1. Create tasks that field reps must perform at a visit. See [Create Tasks for Distributor Visits](https://help.salesforce.com/s/articleView?id=ind.mfg_pvm_create_tasks_user.htm&release=264.0.0&type=5 "Define tasks that a field rep can perform during a visit to a distributor or a partner by creating generic visit task records. For example, a rep can upsell additional products, negotiate sales agreement renewals, discuss discounts, rebates, and more. Sales managers can define their own tasks and associate their own assessment indicators with the tasks that help capture key business and performance metrics.").
2. Specify the parameters to capture the performance or compliance metrics. See [Create Assessment Indicators for Distributor Visit Tasks](https://help.salesforce.com/s/articleView?id=ind.mfg_pvm_create_assessment_indicators_user.htm&release=264.0.0&type=5 "Define assessment indicator definitions to specify the parameters to measure a distributor’s performance or compliance. These records are used to define metrics for specific task contexts.").
3. Associate other Salesforce records with tasks to make the visits more meaningful. See [Set Context for a Visit Task](https://help.salesforce.com/s/articleView?id=ind.mfg_pvm_define_task_context_user.htm&release=264.0.0&type=5 "A task performed during a visit can have a specific context such as a distributor’s account, a specific order, a product, or even a sales agreement. Sales mangers can associate specific assessment indicators with a task to make it more meaningful. The context of a task makes the job specific for the field rep.").
4. Compare expected and actual values for the metrics captured for a particular task. See [Compare Targets and Actuals with Generic Visit Key Performance Indicators](https://help.salesforce.com/s/articleView?id=ind.mfg_pvm_create_generic_visit_kpi_user.htm&release=264.0.0&type=5 "Create Generic Visit Key Performance Indicator records to associate an assessment indicator definition to a visit task context. These records help sales managers compare expected versus actual values for metrics captured for a particular task.").
5. Create an action plan template to capture the frequently performed tasks. See [Create an Action Plan Template for Distributor Visits](https://help.salesforce.com/s/articleView?id=ind.mfg_pvm_create_action_plan_template_user.htm&release=264.0.0&type=5 "An action plan contains a set of tasks to be performed during a visit. An action plan template is a reusable list of commonly or frequently performed tasks. Sales managers can create an action plan template that contains commonly performed tasks, and can use the template to create action plans for multiple visits. For example, you can create an action plan template for quarterly distributor visits and add a few typical tasks such as conducting a survey, reviewing the last quarter’s finances, and pitching the sale of a new product. Then, you create an action plan for distributor visit using the action plan template.").

## Sales Manager Workflow

1. Create a visit and assign a field rep. See [Create a Visit](https://help.salesforce.com/s/articleView?id=ind.mfg_pvm_create_visits_user.htm&release=264.0.0&type=5 "Create a visit and assign a field rep to the intended visit location such as a distribution center, a customer’s office, or a supplier’s warehouse.").
2. Relate an action plan to a visit. See [Determine Tasks to Perform During a Distributor Visit](https://help.salesforce.com/s/articleView?id=ind.mfg_pvm_action_plan_user.htm&release=264.0.0&type=5 "An action plan defines the tasks to be performed during a visit. Sales managers can create action plan templates to capture frequently performed tasks for specific types of visits. Then, they can create action plans for visits using an action plan template. After they create an action plan for a visit using an action plan template, the tasks in the action plan template are added to the action plan.").
3. After a field rep completes their visit, view completed tasks and track the captured metrics.

## Field Rep Workflow

Start a visit by using the Partner Visits app on your mobile device. Check visit details, perform tasks, capture metrics, and take notes. See [Execute Visits and Perform Tasks](https://help.salesforce.com/s/articleView?id=ind.mfg_pvm_container_perform_visits.htm&release=264.0.0&type=5 "The Partner Visits mobile app helps field reps stay organized while they juggle their tasks. The app provides a complete view of the most relevant, actionable information on a mobile device without logging into multiple systems. Field reps can focus on the visits for each day, view key information for each visit, perform tasks, capture metric values, and take notes on the go within the context of the tasks.").