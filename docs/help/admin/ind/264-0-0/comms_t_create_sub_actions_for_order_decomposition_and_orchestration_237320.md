---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb6a91770ff3c74eee9111dd06c65d9b7c8bc41a1811686216aa5c6e3fd50f72
title: Create Sub Actions for Order Decomposition and Orchestration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_create_sub_actions_for_order_decomposition_and_orchestration_237320.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_create_sub_actions_for_order_decomposition_and_orchestration_237320.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e7e5661598d0a02437da4a1f84a4f8a0bf9e5ca53c2f82fa74eb2dd503b0adf
description: Sub actions allow you to be more detailed than the out of the box actions allow. For example, you might have different types of suspensions, such as on-demand suspension, fraud suspensions, and so on. Create custom sub actions to support the main suspend action.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create Sub Actions for Order Decomposition and Orchestration

Sub actions allow you to be more detailed than the out of the box actions allow. For example, you might have different types of suspensions, such as on-demand suspension, fraud suspensions, and so on. Create custom sub actions to support the main suspend action.

To set up sub actions, you'll make a change to both the Order Product object and the Orchestration Scenario object:

## Result

The new sub action is now available for you to choose when editing an orchestration scenario.

![The Orchestration Scenario Edit screen, with a new sub action highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_added_pick.png)

- **[Add a sub-action to the Order Product Object or Orchestration Scenario Object](https://help.salesforce.com/s/articleView?id=ind.comms_t_add_a_sub_action_to_the_order_product_object_or_orchestration_scenarioobject_237325.htm&release=264.0.0&type=5)**  
    Sub Action is a field of type Picklist in the Order Product and Orchestration Scenario objects. You can add values to this picklist in the Object Manager in Setup.