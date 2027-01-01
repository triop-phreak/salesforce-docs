---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ddff4308a8c3e38e2bec4587f3018a5b75dd3d146fda6e945afbb6945a600339
title: Eligibility Rules for Vehicle Remote Actions and Notifications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_connected_services_eligibility_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_connected_services_eligibility_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 109c315d83f9525bec32b42866b74bcbf0e0ed381db3b05740a8e93337427f68
description: Remote actions such as door lock and unlock, and remote driver notifications are service processes that service agents can launch from the Action Launcher on a Vehicle record page. But companies often want to restrict the access of these actions for specific vehicle models, and specific groups of agents. List these service processes as products and configure the eligibility rules for the products so your service agents see only the service processes that they’re qualified for. You can also add eligibility rules to differentiate the processes by products or vehicle models. For example, show only the remote door lock and unlock service process on Vehicle record pages where the customer has purchased a premium subscription to avail such services.
products:
  - Automotive
release: "264"
---
# Eligibility Rules for Vehicle Remote Actions and Notifications

Remote actions such as door lock and unlock, and remote driver notifications are service processes that service agents can launch from the Action Launcher on a Vehicle record page. But companies often want to restrict the access of these actions for specific vehicle models, and specific groups of agents. List these service processes as products and configure the eligibility rules for the products so your service agents see only the service processes that they’re qualified for. You can also add eligibility rules to differentiate the processes by products or vehicle models. For example, show only the remote door lock and unlock service process on Vehicle record pages where the customer has purchased a premium subscription to avail such services.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

Let’s consider a scenario where you want to restrict the visibility of the service processes based on the department your service agents are assigned to and also based on the vehicle owner’s rating. Your company uses the predefined remote lock and unlock remote action service process and the remote notification service process. Your Salesforce admin has also created a custom remote action service process for remote ignition control. This table shows the qualification rules for the three service processes.

  
| Service Process | Service Agent Qualification Rule | Customer Qualification Rule |
| --- | --- | --- |
| Remote Notification | Visible to service agents in the Customer Engagement department | Visible for all vehicles owned by customers with Gold rating |
| Remote Door Lock and Unlock | Visible to service agents in the Emergency Assistance department | Visible for all vehicles owned by customers with Gold rating |
| Remote Ignition Control | Visible to service agents in the Emergency Assistance department | Visible for all vehicles owned by customers with Gold rating |

1. **[Create a Record Type for Connected Vehicle Service Processes](https://help.salesforce.com/s/articleView?id=ind.auto_connected_services_eligibilitycreate_a_record_type_for_connected_vehicle_service_processes.htm&release=264.0.0&type=5)**  
    Before you create eligibility rules for specific service process definitions, represent all service processes as products in Automotive Cloud. To distinguish service process products from other types of products in Product Catalog Management, create a Product record type for service processes.
2. **[Add Vehicle Service Processes to a Catalog](https://help.salesforce.com/s/articleView?id=ind.auto_connected_services_eligibilitycreate_and_activate_connected_vehicle_service_process_definitions.htm&release=264.0.0&type=5)**  
    The service processes that you want to configure eligibility rules for are listed as products in Product Catalog Management. Add the service process products to a service catalog, and then define eligibility rules to determine how and for whom the service processes are visible.
3. **[Assign Connected Vehicle Service Processes to Catalog Categories](https://help.salesforce.com/s/articleView?id=ind.auto_connected_services_eligibilityassign_connected_vehicle_service_processes_to_catalog_categories.htm&release=264.0.0&type=5)**  
    Group the service process products in your service catalog. Create catalog categories for service process products based on the service agent groups that the products are relevant for. Organize your service processes by assigning them to catalog categories.
4. **[Create a Connected Vehicle Eligibility Context Definition](https://help.salesforce.com/s/articleView?id=ind.auto_connected_services_eligibilitycreate_a_context_definition_for_connected_vehicle_service_processes.htm&release=264.0.0&type=5)**  
    Define the context structure that determines the eligibility of the service process product. Create a context definition where the nodes and attributes represent the information used to build and execute the qualification rules procedure. For example, to evaluate the eligibility of a service process based on product attributes, add the Product object as a node and its fields as attributes in the context definition.
5. **[Create a Connected Vehicle Eligibility Context Mapping](https://help.salesforce.com/s/articleView?id=ind.auto_connected_services_eligibilityactivate_the_connected_vehicle_eligibility_context_definition.htm&release=264.0.0&type=5)**  
    Map a context definition’s nodes and attributes to standard or custom objects and their fields. The mapping feeds data into the definition and this data is used by an expression set to evaluate the qualification of service process products. Map the nodes and attributes in the VehicleOwnerAgentContext definition to User and Account objects.
6. **[Create a Connected Vehicle Service Process Eligibility Decision Table](https://help.salesforce.com/s/articleView?id=ind.auto_connected_services_eligibilitycreate_a_connected_vehicle_service_process_eligibility_decision_table.htm&release=264.0.0&type=5)**  
    Use a decision table and a rule object to determine the qualification criteria for service process products. The decision table uses the attributes in a context definition as input and gives an output
7. **[Create Qualification Rules for the Connected Vehicle Service Processes](https://help.salesforce.com/s/articleView?id=ind.auto_connected_services_eligibilitycreate_qualification_rules_for_the_connected_vehicle_service_processes.htm&release=264.0.0&type=5)**  
    Control the visibility of service processes to your service agents by creating qualification rules. To create a qualification rule, define the input criteria that the service process product must meet to become visible. When a service process product meets the qualification criteria, service agents can launch the service process from the Action Launcher of a Vehicle record page.
8. **[Create a Qualification Rules Procedure for the Connected Vehicle Service Processes](https://help.salesforce.com/s/articleView?id=ind.auto_connected_services_eligibilitycreate_a_qualification_rules_procedure_for_the_connected_vehicle_service_processes.htm&release=264.0.0&type=5)**  
    A qualification rules procedure uses an expression set and a context definition to evaluate the qualification of a service process product. In the expression set version, when you design the expression set, use the decision table created for determining service process product eligibility as the lookup table. Use the context definition’s tags for nodes and attributes as the list variables in the expression set’s steps.
9. **[Modify the Action Launcher Properties for Connected Vehicle Service Processes](https://help.salesforce.com/s/articleView?id=ind.auto_connected_services_eligibilitymodify_the_action_launcher_properties_for_connected_vehicle_service_processes.htm&release=264.0.0&type=5)**  
    To show your users the qualified service process products on a Vehicle record, specify the service catalog and expression set names in the properties of the Action Launcher component. Your service agents can search and invoke service process products from the Action Launcher. The Action Launcher displays all service processes that are defined by using Service Process Studio and cataloged by using Product Catalog Management.