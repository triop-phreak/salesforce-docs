---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ebb3e5c295173bcd8ab29b2e3f6bb8c4d7dc60c25b4d8704de4e805b22fe4f8f
title: Fulfillment Step Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fulfillment_step_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fulfillment_step_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b588906038edafdde3deece229ba15d541db1da94db9d7a2b2538f2a6d72e75
description: When you plan your orchestration, keep in mind the different types of fulfillment steps, and how they work. Fulfillment step types can be used to define manual tasks, automated tasks, milestones, callouts, and other actions.
products:
  - Revenue Cloud
release: "264"
---
# Fulfillment Step Types

When you plan your orchestration, keep in mind the different types of fulfillment steps, and how they work. Fulfillment step types can be used to define manual tasks, automated tasks, milestones, callouts, and other actions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of <span>Revenue Cloud</span></td></tr></tbody></table>

Fulfillment steps are defined in the fulfillment workspace. For more information on how to create fulfillment steps, see [Define Orchestration Plan Components](https://help.salesforce.com/s/articleView?id=ind.dro_define_orchestration_components.htm&release=264.0.0&type=5 "Create and organize fulfillment steps, their dependencies, and fulfillment processes in fulfillment workspaces.").

As you create your fulfillment steps, use the following references to understand how the different fulfillment types function.

- **[Auto Task Fulfillment Step](https://help.salesforce.com/s/articleView?id=ind.dro_auto_task.htm&release=264.0.0&type=5)**  
    Use auto tasks to process data automatically as part of your orchestration plan. An auto task fulfillment step requires a Salesforce Flow to perform the automation.
- **[Callout Fulfillment Step](https://help.salesforce.com/s/articleView?id=ind.dro_callout.htm&release=264.0.0&type=5)**  
    When fulfilling orders, Dynamic Revenue Orchestrator (DRO) might need to communicate with external systems. A callout handles that communication.
- **[Manual Task Fulfillment Step](https://help.salesforce.com/s/articleView?id=ind.dro_manual_task.htm&release=264.0.0&type=5)**  
    Add a manual task to orchestration when you need user input at a particular place in the fulfillment flow. For example, when you need an approval sign-off or manual enrichment of data. Dynamic Revenue Orchestrator (DRO) can assign a manual task to a user or a queue.
- **[Milestone Fulfillment Step](https://help.salesforce.com/s/articleView?id=ind.dro_milestone.htm&release=264.0.0&type=5)**  
    A milestone represents a point in the fulfillment process between different flows of control, and is completed when all of its dependencies have been completed. For example, you can use a milestone to indicate a fulfilled order, at the end of your orchestration plan.
- **[Pause Fulfillment Step](https://help.salesforce.com/s/articleView?id=ind.dro_pause.htm&release=264.0.0&type=5)**  
    Add a pause step to hold a fulfillment plan until your conditions are met. When orchestration reaches the pause step, the step enters the In Progress state and fulfillment stops. Dynamic Revenue Orchestrator (DRO) reevaluates the Resume On rule only when an update changes an order line item or fulfillment order line item attribute that the rule uses. Once the Resume On rule conditions are met, the pause step moves to the Completed state and fulfillment continues.
- **[Staged Assetize Step](https://help.salesforce.com/s/articleView?id=ind.dro_staged_assetize_step.htm&release=264.0.0&type=5)**  
    Use a staged assetization step to assetize standalone products or product bundles while other order line items are in process.