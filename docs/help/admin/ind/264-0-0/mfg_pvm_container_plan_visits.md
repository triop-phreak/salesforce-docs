---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 88d49a06d6985ff1c7f31614d8de9b78961fe4fbae8df1e13fb3a917ab7a24d9
title: Plan Effective Visits to Partners
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_pvm_container_plan_visits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_pvm_container_plan_visits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dfa60742dad5978e09256e40a8945cc68be591d97e1592c17147d11805c6c41d
description: Track and manage the performance of distributors in your territory. Sales managers can plan visits for their field reps to visit distributor locations, assign tasks to be performed in a visit, and define metrics to capture during a visit. After a visit is complete, you can compare the expected metrics versus the actual metrics for the key performance indicators you defined and then take necessary actions.
products:
  - Manufacturing
release: "264"
---
# Plan Effective Visits to Partners

Track and manage the performance of distributors in your territory. Sales managers can plan visits for their field reps to visit distributor locations, assign tasks to be performed in a visit, and define metrics to capture during a visit. After a visit is complete, you can compare the expected metrics versus the actual metrics for the key performance indicators you defined and then take necessary actions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

- **[Create Tasks for Distributor Visits](https://help.salesforce.com/s/articleView?id=ind.mfg_pvm_create_tasks_user.htm&release=264.0.0&type=5)**  
    Define tasks that a field rep can perform during a visit to a distributor or a partner by creating generic visit task records. For example, a rep can upsell additional products, negotiate sales agreement renewals, discuss discounts, rebates, and more. Sales managers can define their own tasks and associate their own assessment indicators with the tasks that help capture key business and performance metrics.
- **[Create Assessment Indicators for Distributor Visit Tasks](https://help.salesforce.com/s/articleView?id=ind.mfg_pvm_create_assessment_indicators_user.htm&release=264.0.0&type=5)**  
    Define assessment indicator definitions to specify the parameters to measure a distributor’s performance or compliance. These records are used to define metrics for specific task contexts.
- **[Set Context for a Visit Task](https://help.salesforce.com/s/articleView?id=ind.mfg_pvm_define_task_context_user.htm&release=264.0.0&type=5)**  
    A task performed during a visit can have a specific context such as a distributor’s account, a specific order, a product, or even a sales agreement. Sales mangers can associate specific assessment indicators with a task to make it more meaningful. The context of a task makes the job specific for the field rep.
- **[Compare Targets and Actuals with Generic Visit Key Performance Indicators](https://help.salesforce.com/s/articleView?id=ind.mfg_pvm_create_generic_visit_kpi_user.htm&release=264.0.0&type=5)**  
    Create Generic Visit Key Performance Indicator records to associate an assessment indicator definition to a visit task context. These records help sales managers compare expected versus actual values for metrics captured for a particular task.
- **[Create an Action Plan Template for Distributor Visits](https://help.salesforce.com/s/articleView?id=ind.mfg_pvm_create_action_plan_template_user.htm&release=264.0.0&type=5)**  
    An action plan contains a set of tasks to be performed during a visit. An action plan template is a reusable list of commonly or frequently performed tasks. Sales managers can create an action plan template that contains commonly performed tasks, and can use the template to create action plans for multiple visits. For example, you can create an action plan template for quarterly distributor visits and add a few typical tasks such as conducting a survey, reviewing the last quarter’s finances, and pitching the sale of a new product. Then, you create an action plan for distributor visit using the action plan template.
- **[Create a Visit](https://help.salesforce.com/s/articleView?id=ind.mfg_pvm_create_visits_user.htm&release=264.0.0&type=5)**  
    Create a visit and assign a field rep to the intended visit location such as a distribution center, a customer’s office, or a supplier’s warehouse.
- **[Determine Tasks to Perform During a Distributor Visit](https://help.salesforce.com/s/articleView?id=ind.mfg_pvm_action_plan_user.htm&release=264.0.0&type=5)**  
    An action plan defines the tasks to be performed during a visit. Sales managers can create action plan templates to capture frequently performed tasks for specific types of visits. Then, they can create action plans for visits using an action plan template. After they create an action plan for a visit using an action plan template, the tasks in the action plan template are added to the action plan.