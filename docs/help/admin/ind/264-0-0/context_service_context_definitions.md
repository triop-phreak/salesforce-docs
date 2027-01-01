---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c90f0212881fd36d03acd8157a6069d858b5a20c1e76e72ceecdc7eedb145c6
title: Context Definitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/context_service_context_definitions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.context_service_context_definitions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2478fe3d848dfb68632d57be04502db2d063e5f467661dd538bea95dbe8604c4
description: Context definitions ensure efficient data access at every step of the process. A context definition defines the relationship between the nodes and the attributes within each node. Your users can use nodes and attributes to easily access the relevant data from the mapped data source. Various Salesforce products offer predefined context definitions based on their use case.
products:
  - Manufacturing
release: "264"
---
# Context Definitions

Context definitions ensure efficient data access at every step of the process. A context definition defines the relationship between the nodes and the attributes within each node. Your users can use nodes and attributes to easily access the relevant data from the mapped data source. Various Salesforce products offer predefined context definitions based on their use case.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> editions for Industries clouds where Context Service is enabled</td></tr></tbody></table>

- **[View, Edit, and Delete Saved Context Definitions](https://help.salesforce.com/s/articleView?id=ind.context_service_view_edit_saved_context_definitions.htm&release=264.0.0&type=5)**  
    Extend or clone a standard definition, or clone a custom definition and modify it to meet your requirements. All your context definitions are listed on the Context Definitions page, under the Custom Definitions and Standard Definitions tabs. The Custom Definitions tab shows the definitions created by the customer, and the Standard Definitions tab shows the definitions available with the product.
- **[Create a Context Definition](https://help.salesforce.com/s/articleView?id=ind.context_service_create_context_definitions.htm&release=264.0.0&type=5)**  
    Create a context definition by choosing nodes, defining their relationship, adding attributes, and applying context tags.
- **[Activate a Context Definition](https://help.salesforce.com/s/articleView?id=ind.context_service_activate_context_definition.htm&release=264.0.0&type=5)**  
    To start using the context definition, you must first activate it. After it’s activated, your consuming application can execute various procedures using context definitions.
- **[Extend a Context Definition](https://help.salesforce.com/s/articleView?id=ind.context_service_extend_context_definitions.htm&release=264.0.0&type=5)**  
    Extend a standard definition from which you want to inherit all the standard components such as nodes, attributes, and mappings. Customize the extended definition by adding new components. Use the Sync Now option to instantly upgrade the standard components to their latest version.
- **[Upgrade a Context Definition](https://help.salesforce.com/s/articleView?id=ind.context_service_upgrade_context_definitions.htm&release=264.0.0&type=5)**  
    Extended context definitions are auto-upgraded to their latest version. When an extended definition is out of sync with the standard definition, use the Sync Now option to instantly upgrade the standard components to their latest version. Easily track the progress of the sync by checking the sync status.
- **[Clone a Context Definition](https://help.salesforce.com/s/articleView?id=ind.context_service_clone_context_definitions.htm&release=264.0.0&type=5)**  
    When you create a context definition, manually entering attributes and tags can be time-consuming, especially if your node has several attributes. To save time, clone an existing context definition and modify it based on your requirements. When cloning an extended context definition, you can also preserve the inheritance to the parent context definition.