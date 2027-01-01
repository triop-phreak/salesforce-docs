---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a3ac275d09d2092f084072d25ec6e3da6b49827b63bebacd9fea671bde9aa9ba
title: Configure Plan Definitions for Rollback or Amendment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_configuring_plan_definitions_for_rollback_or_amendment_234531.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_configuring_plan_definitions_for_rollback_or_amendment_234531.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fedcb6966c56817948d61e0978e280440b72a0f91699ee1b38e360f9476e5dcd
description: You can configure an orchestration plan definition to act as a rollback or amendment plan definition. These plans orchestrate the rollback or amendment of orchestration items when an order is canceled or amended.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Configure Plan Definitions for Rollback or Amendment

You can configure an orchestration plan definition to act as a rollback or amendment plan definition. These plans orchestrate the rollback or amendment of orchestration items when an order is canceled or amended.

For example, if a SIM card was part of an order, and the order was canceled, then rolling back the orchestration item with the SIM card allows the SIM card to be used again in a different customer order.

To configure a rollback or amendment plan, follow the steps below:

1. Create an orchestration plan definition to act as a rollback or amend plan definition. See [Orchestration Plan Definition](https://help.salesforce.com/s/articleView?id=ind.comms_t_orchestration_plan_definition_231046.htm&release=264.0.0&type=5 "Industries Order Management uses orchestration plan definitions to specify how to fulfill orders across a set of fulfillment systems. Orchestration plan definitions group order processing tasks for the fulfillment requests that were created by the decomposition process.")
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)
    
    Note Any orchestration scope that you apply to tasks in a rollback or amend plan definition are ignored, except for the Global scope.
2. Navigate to an orchestration item definition that should be associated with a rollback plan or an amendment plan.
3. Click the pencil icon to the right of the type of plan definition that you want to add.
    
    ![The Orchestration Item Definition window, with the pencil icons highlighted next to Amend Plan Definition and Rollback Plan Definition.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_amend_rollback_assign.png)
4. Click in the **Search** field and search for the plan that you created.