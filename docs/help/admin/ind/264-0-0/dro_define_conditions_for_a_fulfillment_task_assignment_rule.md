---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fedd72b5322578a9929fb81aa1ac728a33ea7cc9bc0c19f339f380f91a5fdd81
title: Define the Conditions for a Fulfillment Task Assignment Rule
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dro_define_conditions_for_a_fulfillment_task_assignment_rule.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dro_define_conditions_for_a_fulfillment_task_assignment_rule.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c9e0eda49d922a927915d778f01e5746f2c28ff637a950096e7a8795d6dcec0d
description: Optionally, set up the conditions that must be met for the assignment rule to run.
products:
  - Revenue Cloud
release: "264"
---
# Define the Conditions for a Fulfillment Task Assignment Rule

Optionally, set up the conditions that must be met for the assignment rule to run.

1. From the App Launcher, find and select **Fulfillment Workspaces**.
2. Select the workspace you wish to edit.
    
    To use the Fulfillment Workspace to assign rules, the step must already be assigned to a queue with the Step Assignment Method set to Context Based.
3. In the Fulfillment Workspace, click ![Down arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/dro/icons/dro_down_60.png) on a fulfillment step, and select **Add Fulfillment Task Assignment Rule**.
4. Click **Add Condition**.
5. Choose whether the rule is based on a Sales Transaction Item or Fulfillment Line Item.
6. Select the resources you wish to evaulute. The resources are either sales transaction or fulfillment line item context tags as defined in DRO context definition.
7. Add additional resources to evaluate, if necessary.
8. Save your work.

#### See Also

- [Understand Execution Conditions for Order Fulfillment](https://help.salesforce.com/s/articleView?id=ind.dro_conditions_in_dynamic_revenue_orchestrator.htm&release=264.0.0&type=5 "Create conditions to control when a fulfillment step, step group, scenario, or a task assignment rule applies.")