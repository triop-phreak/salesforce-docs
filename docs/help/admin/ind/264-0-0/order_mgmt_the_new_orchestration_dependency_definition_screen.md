---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0966bb5a327c6ae682fd92225c88e5ba29b806d3a1e173fe9dcf332a8b7ea44f
title: The New Orchestration Dependency Definition Screen
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/order_mgmt_the_new_orchestration_dependency_definition_screen.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.order_mgmt_the_new_orchestration_dependency_definition_screen.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e1c38fd3f2d41540c4612992ecd224e88cd55f5f329be27880292abe826d9b45
description: When creating an orchestration dependency, fill out the fields on the New Orchestration Dependency Definition screen.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# The New Orchestration Dependency Definition Screen

When creating an orchestration dependency, fill out the fields on the New Orchestration Dependency Definition screen.

When defining an orchestration item, click **Orchestration Dependency Definitions**. The fields are as follows:

- **Dependency Definition Name**: Give a name to the dependency definition.
- **Orchestration Item Definition**: This field shows the orchestration item that you're defining. This item is the one that is referred to in the **Dependency Type** field.
- **Dependency Item Definition**: This feld shows the OTHER orchestration item. That is, not the one that you're currently defining, but the one that you want to be processebefore (or after) the one you're defining.
- **Dependency Type**: This field specifies the dependency between the orchestration item that you're defining (shown in the **Orchestration Item Definition** field) and the other orchestration item (shown in the **Dependency Item Definition** field).
    
    - **Depends On**: The item in the **Orchestration Item Definition** field depends on, and is processed after, the item in the **Dependency Item Definition** field.
    - **Should Be Processed Before**: The item in the **Orchestration Item Definition** field is processed before the item in the **Dependency Item Definition** field.
- **Scope**: The scope determines how many orchestration items are created for a given number of order items. For more information, see [Orchestration Scope](https://help.salesforce.com/s/articleView?id=ind.comms_t_orchestration_scope_232077.htm&release=264.0.0&type=5 "The Scope field on an orchestration plan definition defines a default scope for orchestration items contained by a plan if the item does not have a scope defined.").