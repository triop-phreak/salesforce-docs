---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cad09c0859460defb65bd2f797167d4a23270afc2cb9f93ed74709448e6c34c5
title: Order Lifecycle Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_order_lifecycle_management_using_object_state_definitions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_order_lifecycle_management_using_object_state_definitions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f799bda708aca4e8ad2e739bb689b5aa339608ba3f17dffa1288a702e210868a
description: Define the possible states and transitions for an order by using order lifecycle. For example, define states such as Submitted, Processing, and Fulfilled. Then specify that an order state changes from Submitted to Processing and from Processing to Fulfilled.
products:
  - Revenue Cloud
release: "264"
---
# Order Lifecycle Management

Define the possible states and transitions for an order by using order lifecycle. For example, define states such as Submitted, Processing, and Fulfilled. Then specify that an order state changes from Submitted to Processing and from Processing to Fulfilled.

Control access to specific states or state transitions by using custom permissions. Define different lifecycles for different application usage types. For each application usage type, create multiple lifecycles and enter the criteria to specify which lifecycle is applicable. Use object state definitions to define order lifecycles.

1. **[Order Lifecycle States and Transitions](https://help.salesforce.com/s/articleView?id=ind.qocal_order_lifecycle_management_example.htm&release=264.0.0&type=5)**  
    Familiarize yourself with the specific states and transitions used to manage an order through its lifecycle. Use this example and the accompanying object state definitions to configure valid status changes and establish clear fulfillment milestones in your Salesforce org.
2. **[Implement an Object State Definition for Order Lifecycle Management](https://help.salesforce.com/s/articleView?id=ind.qocal_create_object_state_definition.htm&release=264.0.0&type=5)**  
    Establish the foundation for managing an order through its lifecycle by defining object state values and valid transitions. Object state definitions help you to control the progression of orders and establish a clear fulfillment process within Revenue Cloud.
3. **[Create Object State Values for Order Lifecycle Management](https://help.salesforce.com/s/articleView?id=ind.qocal_create_object_state_values.htm&release=264.0.0&type=5)**  
    Define the possible states for the order object to establish the stages of your order lifecycle. Ensure the name of your object state values exactly match the API names of your order status picklist values to maintain data integrity.
4. **[Create Object State Transitions for Order Lifecycle Management](https://help.salesforce.com/s/articleView?id=ind.qocal_create_object_state_transitions.htm&release=264.0.0&type=5)**  
    Define valid status changes between states to control how an order moves through its lifecycle. For example, create a transition that moves an order from Draft to Activated.
5. **[Control Access to States and State Transitions](https://help.salesforce.com/s/articleView?id=ind.qocal_control_access_to_states_and_state_transitions.htm&release=264.0.0&type=5)**  
    Create custom permissions to restrict or grant access to order states and transitions for specific user groups. Assigning these permissions ensures that only authorized agents move an order to its next supported stage in the fulfillment process.
6. **[Activate an Object State Definition](https://help.salesforce.com/s/articleView?id=ind.qocal_activate_an_object_state_definition.htm&release=264.0.0&type=5)**  
    To use an object state definition, you must activate it.