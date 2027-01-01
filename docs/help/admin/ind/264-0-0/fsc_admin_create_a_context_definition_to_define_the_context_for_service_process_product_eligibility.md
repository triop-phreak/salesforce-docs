---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 113980e5cde0cbb77ebe97e98b8ace94468d6ba950aebcd0db59f684254d14f5
title: Create a Context Definition to Define the Context for Service Process Product Eligibility
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_create_a_context_definition_to_define_the_context_for_service_process_product_eligibility.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_a_context_definition_to_define_the_context_for_service_process_product_eligibility.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a7f7c9c858817db7d4c557937a6b7f3f5cbc85db16b8516036e07e5cfb9ed09
description: Define the context structure or scenario in which you want to determine the service process product eligibility. The context definition has the complete set of information to build and run the qualification rules procedure to evaluate the eligibility of a service process product.
products:
  - Financial Services
release: "264"
---
# Create a Context Definition to Define the Context for Service Process Product Eligibility

Define the context structure or scenario in which you want to determine the service process product eligibility. The context definition has the complete set of information to build and run the qualification rules procedure to evaluate the eligibility of a service process product.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the <a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_prerequisites_configure_eligibility_rules_user_access_control_service_processes.htm&amp;release=264.0.0&amp;type=5" title="To configure eligibility rules and access control for your service processes, you must first make the service processes available as service process products. You can list service processes as products by syncing service process definitions in Service Process Studio to Product Catalog Management. Before you sync service process definitions, review these considerations.">required licenses</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d174131e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d174131e72 ">To create and activate a context definition:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d174131e72 ">
              <p style="margin-bottom:0;">Product Catalog Management Designer
                OR
                Financial Services Cloud Extension OR FSC Service</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, enable Context Service in your Salesforce org. See [Turn on Context Service](https://help.salesforce.com/s/articleView?id=ind.context_service_turn_on_context_service.htm&type=5&language=en_US)

1. From Setup, in the Quick Find box, enter Context Definitions, and then select **Context Definitions**.
2. Click **New**.
3. Enter AccountUserContext as the name.
4. Enter the effective start and end dates for the definition.
    
    To use a context definition in an expression set, enter a start date that’s before the expression set’s start date, and enter an end date that’s after the expression set’s end date.
5. To define the relationship between the definition’s nodes, create the definition’s structure.
    1. Add a node named Account.
        
        This node represents all the attributes related to the Account based on which you want to determine the service process product qualification for a customer.
    2. To the Account node, add two sibling nodes named Catalog and User.
        
        The Catalog node contains all the attributes related to the catalog, including the child nodes and their attributes. The User node contains all the attributes related to the User based on which you want to determine the service process product qualification for a user.
    3. To the Catalog node, add a child node named Category.
    4. To the Category node, add a child node named Category Product.
        
        Here’s the context definition structure.
        
        ![context definition structure](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_eligibility_rules/contextdefstructure.png)
6. Click **Next**.
7. Add attributes to each node, select whether the attribute is used as input, output, or both, and select the data type for each attribute.
    
    Here are the attributes in the Account node.
    
    ![account node](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_eligibility_rules/account_node.png)
    
    Here are the attributes in the Catalog node.
    
    ![catalog node](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_eligibility_rules/catalog_node.png)
    
    Here are the attributes in the Category child node.
    
    ![category child node](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_eligibility_rules/category_child_node.png)
    
    Here are the attributes in the CategoryProduct child node.
    
    ![category product child node](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_eligibility_rules/category_product_node.png)
    
    Here are the attributes in the User node.
    
    ![user node](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_eligibility_rules/user_node.png)
8. Click **Next**, and then add tags for each node and the node’s attributes.
    
    Tags appear as list variables in the versions of the expression sets that are associated with context definitions.
    
    Here are the tags for the Account node and their attributes.
    
    ![account attributes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_eligibility_rules/account_attr.png)
    
    Here are the tags for the Catalog node and their attributes.
    
    ![catalog attributes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_eligibility_rules/catlog_attr.png)
    
    Here are the tags for the Category node and their attributes.
    
    ![category attributes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_eligibility_rules/catgory_attr.png)
    
    Here are the tags for the CategoryProduct node and their attributes.
    
    ![category product attributes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_eligibility_rules/category_prod_attr.png)
    
    Here are the tags for the User node and their attributes.
    
    ![user attributes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_eligibility_rules/user_attr.png)
9. Save the definition.

#### See Also

- [Create Context Definitions](https://help.salesforce.com/s/articleView?id=ind.context_service_create_context_definitions.htm&type=5&language=en_US)
- [Activate Context Definitions](https://help.salesforce.com/s/articleView?id=ind.context_service_activate_context_definition.htm&type=5&language=en_US)