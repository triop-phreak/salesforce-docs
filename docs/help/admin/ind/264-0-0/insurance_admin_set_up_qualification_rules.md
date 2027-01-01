---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 873ab722406603d372f8b2815195d101e3c5db1fd71be0b07063853b5bb239a5
title: Set Up Product Qualification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_set_up_qualification_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_set_up_qualification_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 425320208a864917714334f58f8401b1e53fcbf77fee6a1f8c756a71fa3cb91f
description: To make sure your users browse only qualified products in product catalog, you must create context definitions and decision tables for Product Catalog Management, create qualification rules and qualification rule procedure, and then configure product discovery settings.
products:
  - Insurance
release: "264"
---
# Set Up Product Qualification

To make sure your users browse only qualified products in product catalog, you must create context definitions and decision tables for Product Catalog Management, create qualification rules and qualification rule procedure, and then configure product discovery settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Digital Insurance Platform where Product Configuration is enabled with the Revenue Lifecycle Management add-on</td></tr></tbody></table>

1. [Create context definitions for Product Catalog Management](https://help.salesforce.com/s/articleView?id=ind.product_catalog_context_definitions_for_product_catalog_management.htm&type=5&language=en_US).
    
    To ensure efficient data access to qualification procedures and the pricing procedure used in Product Discovery and Product Discovery APIs, create context definitions. To create a context definition, [extend the predefined ProductDiscoveryContext context definition](https://help.salesforce.com/s/articleView?id=ind.product_catalog_extend_productdiscoverycontext_context_definition.htm&type=5&language=en_US).
2. [Create decision tables for Product Catalog Management](https://help.salesforce.com/s/articleView?id=ind.product_catalog_decision_tables_for_product_catalog_management.htm&type=5&language=en_US).
    
    A decision table contains the criteria used for qualification and disqualification of products and product categories. Create a decision table for every type of qualification and disqualification that you want to configure. For example, to specify criteria that determines product qualification and disqualification, create two decision tables: one for product qualification and another for product disqualification.
3. [Create qualification rules](https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_a_qual_rule_for_product.htm&type=5&language=en_US).
    
    Create rules that capture the values for the input criteria that a product or category must meet to be either qualified or disqualified. Even though users see only the qualified products, they can filter both qualified and disqualified products.
4. [Create qualification rule procedure](https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_qual_rule_procedure_for_product.htm&type=5&language=en_US).
    
    A qualification rule procedure has a series of qualification procedure elements that evaluate the rules in a decision table. The procedure accepts a list of categories and products as input and returns the list of products and categories along with their qualification or disqualification information.
5. Configure product discovery settings to populate the information that users see when they use Product Discovery.
    1. From Setup, in the Quick Find box, find and select **Product Discovery Settings**.
    2. In Select Context Definition, select ProductDiscoveryContext or the extended context definition.
    3. Turn on **Qualification Procedure**, and then select the qualification procedure.

- **[Verification of Qualified Products](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_verify_qualified_products.htm&release=264.0.0&type=5)**  
    Browse and add qualified products to quotes.

#### See Also

- [Simulate and Activate a Qualification Rule Procedure](https://help.salesforce.com/s/articleView?id=ind.product_catalog_simulate_and_activate_a_qualification_rule_procedure.htm&language=en_US)