---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b9c717518a500748d48d891c81833858ed6f57f76d95154e90a019d7a662866
title: Configure Eligibility Rules and User Access Control for Service Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/spd_configure_eligibility_rules_and_user_access_control_for_service_processes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.spd_configure_eligibility_rules_and_user_access_control_for_service_processes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff284a521e8becc1572b530b52efc2e569765ca759a2d6037e9a85a54b409dfd
description: Control which service processes are visible for your users and customers in the Action Launcher.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Configure Eligibility Rules and User Access Control for Service Processes

Control which service processes are visible for your users and customers in the Action Launcher.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the <a href="https://help.salesforce.com/s/articleView?id=ind.spd_prerequisites_to_configure_eligibility_rules_and_user_access_control_for_service_processes.htm&amp;release=264.0.0&amp;type=5" title="To configure eligibility rules and access control for your service processes, you must first make the service processes available as service process products. You can list service processes as products by syncing the service process definitions in Service Process Studio with Product Catalog Management.">required licenses</a></td></tr></tbody></table>

![Steps to Configure Eligibility Rules and User Access Control for Service Processes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-service_process_studio-264-0-0-production-enus/49982c28-aadd-4671-9681-db2c642bf0bc/service_process_studio/images/sps_intergration_pcm.png)

1. Set up the prerequisites.
    1. Create a Product record type with SerivceProcess as the record type label and record type name.
        
        By creating a record type for the service processes, you can distinguish your service process products from other types of products in Product Catalog Management. See [Create Record Types](https://help.salesforce.com/s/articleView?id=platform.creating_record_types.htm&type=5&language=en_US).
    2. Enable the integration between Service Process Studio and Product Catalog Management.
        
        By integrating, you can sync service process definitions and list them as service process products in Product Catalog Management. See [Enable Service Process Definition Sync with Product Catalog Management](https://help.salesforce.com/s/articleView?id=ind.spd_enable_service_process_definition_sync_with_product_catalog_management.htm&release=264.0.0&type=5 "To sync service process definitions and list them as service process products in Product Catalog Management, enable the integration between Service Process Studio and Product Catalog Management.").
    3. Create and activate service process definitions in Service Process Studio.
        
        After you create the service process definitions, the service processes are listed as service process products in Product Catalog Management. When service processes are listed as products, you can organize them into catalog and categories and configure eligibility rules to determine how and for whom the service process products are visible. See [Create and Activate Service Process Definitions](https://help.salesforce.com/s/articleView?id=ind.spd_create_service_process_definitions.htm&type=5&language=en_US).
2. Organize the service process products into catalog and catalog categories.
    1. Create a catalog for service process products.
        
        To make the service process products visible in the Action Launcher, add them to a catalog. The Action Launcher uses catalog and catalog categories to show the qualified service process products to your agents and customers. See [Create a Catalog](https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_a_catalog.htm&type=5&language=en_US).
    2. Group the service process products in your catalog into catalog categories.
        
        For example, you can group service process products based on the line of business that they’re relevant for. See [Create Catalog Categories and Subcategories](https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_catalog_categories_and_subcategories.htm&type=5&language=en_US).
    3. Organize your service process products by assigning them to catalog categories. See [Assign Products to Catalog Categories and Subcategories](https://help.salesforce.com/s/articleView?id=ind.product_catalog_assign_products_to_catalog_cat_and_subcategories.htm&type=5&language=en_US).
3. Create and activate a context definition.
    1. Define the context structure or scenario in which you want to determine the service process product eligibility.
        
        The context definition has the complete set of information to build and run the qualification rules procedure to evaluate the eligibility of a service process product. See [Create Context Definitions](https://help.salesforce.com/s/articleView?id=ind.context_service_create_context_definitions.htm&type=5&language=en_US).
    2. Map the definition’s nodes and attributes to sObjects and their fields.
        
        The mapping feeds data into the definition. See [Map Context Definitions](https://help.salesforce.com/s/articleView?id=ind.context_service_map_context_definitions.htm&type=5&language=en_US).
4. Create a decision table and an expression set.
    1. Create and activate a service process product eligibility decision table.
        
        Define the input criteria that the service process product must meet to be qualified. The output field stores the qualification results. See [Create a Decision Table for a Product](https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_dt_for_product.htm&type=5&language=en_US).
    2. Create qualification rules.
        
        Enter the values for the input criteria that the service process product must meet to be qualified. Users and customers can see the service process products when the products meet the qualification criteria. See [Create a Qualification Rule for a Product](https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_a_qual_rule_for_product.htm&type=5&language=en_US).
5. Create a qualification rules procedure.
    
    A qualification rules procedure has a series of qualification procedure elements that evaluate the rules in the decision table. The procedure accepts a list of service process products as input and returns a list of qualified and disqualified service process products as output. The qualification rules procedure uses a decision table, an expression set, and a context definition to fetch the required data for running the qualification rules. See [Create a Qualification Rule Procedure for a Product](https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_qual_rule_procedure_for_product.htm&type=5&language=en_US).
6. Deploy the Action Launcher.
    
    Add the name of the service catalog that contains your service process products and the name of the expression set that contains the eligibility rules in the properties of Action Launcher. See [Integrate Service Catalog with Action Launcher](https://help.salesforce.com/s/articleView?id=ind.integrate_service_catalog_with_action_launcher.htm&type=5&language=en_US).

#### See Also

- [Example: Configure Eligibility Rules and User Access Control for Service Processes](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_example_configure_eligibility_rules_user_access_control_service_processes.htm&type=5&language=en_US)