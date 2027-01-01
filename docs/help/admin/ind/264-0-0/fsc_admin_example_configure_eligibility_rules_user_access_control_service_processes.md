---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b4f1ed5d4e3f2db52bef30690b7af94be93dd9f3a737e9bb503ff462a1325d5c
title: "Example: Configure Eligibility Rules and User Access Control for Service Processes"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_example_configure_eligibility_rules_user_access_control_service_processes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_example_configure_eligibility_rules_user_access_control_service_processes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9eeac31fd3975147803aaa43a35f065a23ffbc89ba4a97e7f1263e1ec9c6aaa9
description: List service processes as service process products and how to configure eligibility rules for these service process products. Your customers and users see only the service process products that they’re qualified for in the Action Launcher on a record details page of a Person Account. You can verify if the eligibility rules work as expected.
products:
  - Financial Services
release: "264"
---
# Example: Configure Eligibility Rules and User Access Control for Service Processes

List service processes as service process products and how to configure eligibility rules for these service process products. Your customers and users see only the service process products that they’re qualified for in the Action Launcher on a record details page of a Person Account. You can verify if the eligibility rules work as expected.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the <a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_prerequisites_configure_eligibility_rules_user_access_control_service_processes.htm&amp;release=264.0.0&amp;type=5" title="To configure eligibility rules and access control for your service processes, you must first make the service processes available as service process products. You can list service processes as products by syncing service process definitions in Service Process Studio to Product Catalog Management. Before you sync service process definitions, review these considerations.">required licenses</a></td></tr></tbody></table>

![Steps to Configure Eligibility Rules and User Access Control for Service Processes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/sps_integration_pcm.png)

Consider that you offer service processes, such as Fee Reversal, Temporary Credit Limit Increase, Manage Standing Instructions, and Update Profile. The Fee Reversal and Temporary Credit Limit Increase service processes are relevant to the retail banking line of business. The Manage Standing Instruction service process is relevant to the wealth management line of business, and the Update Profile service process is relevant to both the retail banking and wealth management lines of business.

 
| Service Process | Line of Business |
| --- | --- |
| Fee Reversal | Retail banking |
| Temporary Credit Limit Increase | Retail banking |
| Manage Standing Instructions | Wealth management |
| Update Profile | Retail banking and wealth management |

Consider a scenario where you want to restrict the visibility of the service processes based on the department that your service agents are assigned to and also based on your customer’s rating.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d366841e148">Service Process</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d366841e151">Qualification Rule to Show Service Process</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d366841e154">Customer Eligibility</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d366841e157">Agent Eligibility</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Service Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d366841e148 ">Fee Reversal</td>

          <td data-label="Qualification Rule to Show Service Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d366841e151 ">Agent’s department is retail banking dept</td>

          <td data-label="Customer Eligibility" class="slds-cell-wrap" style="vertical-align:top;" headers="d366841e154 ">Visible to all customers</td>

          <td data-label="Agent Eligibility" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d366841e157 ">Visible only to the service agents assigned to the retail banking
            dept</td>

        </tr>
        <tr class="">
          <td data-label="Service Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d366841e148 ">Temporary Credit Limit Increase</td>

          <td data-label="Qualification Rule to Show Service Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d366841e151 ">Customer’s rating is Gold and Agent’s department is retail banking dept</td>

          <td data-label="Customer Eligibility" class="slds-cell-wrap" style="vertical-align:top;" headers="d366841e154 ">Visible only to the customers with Gold rating</td>

        </tr>
        <tr class="">
          <td data-label="Service Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d366841e148 ">Manage Standing Instructions</td>

          <td data-label="Qualification Rule to Show Service Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d366841e151 ">Customer’s rating is Silver and Agent’s department is wealth management
            dept</td>

          <td data-label="Customer Eligibility" class="slds-cell-wrap" style="vertical-align:top;" headers="d366841e154 ">Visible only to the customers with Silver rating</td>

          <td data-label="Agent Eligibility" class="slds-cell-wrap" style="vertical-align:top;" headers="d366841e157 ">Visible only to the service agents assigned to the wealth management dept</td>

        </tr>
        <tr class="">
          <td data-label="Service Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d366841e148 ">Update Profile</td>

          <td data-label="Qualification Rule to Show Service Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d366841e151 ">Agent’s department is either the retail banking dept or the wealth management
            dept</td>

          <td data-label="Customer Eligibility" class="slds-cell-wrap" style="vertical-align:top;" headers="d366841e154 ">Visible to all customers</td>

          <td data-label="Agent Eligibility" class="slds-cell-wrap" style="vertical-align:top;" headers="d366841e157 ">Visible to the service agents assigned to either retail banking dept or wealth
            management dept</td>

        </tr>
      </tbody>
    </table>

After you configure the eligibility rules, the Fee Reversal and Temporary Credit Limit Increase service processes are qualified only for the service agents who are assigned to the retail banking department. The Manage Standing Instructions service process is qualified only for the service agents who are assigned to the wealth management department. The Update Profile service process is qualified for the service agents who are assigned either to the retail banking department or the wealth management department. Additionally, the Temporary Credit Limit Increase service process is qualified only for the customers whose rating is Gold, and the Manage Standing Instructions service process is qualified only for the customers whose rating is Silver.

- **[Create a Record Type for Service Processes](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_a_record_type_for_service_processes.htm&release=264.0.0&type=5)**  
    To distinguish service process products from other types of products in Product Catalog Management, create a Product2 record type for service processes.
- **[Create and Activate Service Process Definitions](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_and_activate_service_process_definitions.htm&release=264.0.0&type=5)**  
    Create service process definitions in Service Process Studio for the service processes that you want to configure eligibility rules for. After you create the definitions, the service processes are listed as products in Product Catalog Management so that you can define the eligibility rules to determine how and for whom the service processes are visible.
- **[Create a Catalog for Service Processes](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_a_catalog_for_service_processes.htm&release=264.0.0&type=5)**  
    Add service process products to a service catalog.
- **[Create Catalog Categories for Service Processes](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_catalog_categories_for_service_processes.htm&release=264.0.0&type=5)**  
    Group the service process products in your service catalog. Create catalog categories for service process products based on the line of business that they’re relevant for.
- **[Assign Service Processes to Catalog Categories](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_assign_service_processes_to_catalog_categories.htm&release=264.0.0&type=5)**  
    Organize your service processes by assigning them to catalog categories.
- **[Create a Context Definition to Define the Context for Service Process Product Eligibility](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_a_context_definition_to_define_the_context_for_service_process_product_eligibility.htm&release=264.0.0&type=5)**  
    Define the context structure or scenario in which you want to determine the service process product eligibility. The context definition has the complete set of information to build and run the qualification rules procedure to evaluate the eligibility of a service process product.
- **[Map the Context Definition to Data Sources and Activate the Definition](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_map_the_context_definition_to_data_sources_and_activate_the_definition.htm&release=264.0.0&type=5)**  
    After you create the context definition, map the definition’s nodes and attributes to objects and their fields. The mapping feeds data into the definition and this data is used by the expression set to evaluate the qualification of service process products.
- **[Create a Service Process Eligibility Decision Table](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_a_service_process_eligibility_decision_table.htm&release=264.0.0&type=5)**  
    Use a decision table and a rule object that contains the rules that the decision table uses to determine the service process products qualification.
- **[Create Qualification Rules for Service Processes](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_qualification_rules_for_the_service_processes.htm&release=264.0.0&type=5)**  
    Control the visibility of service processes to your customers and users by creating qualification rules. To create a qualification rule, enter values for the input criteria that the service process product must meet to be qualified. Customers and users can see service process products when the service process products meet the qualification criteria.
- **[Create a Qualification Rules Procedure for Service Processes](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_a_qualification_rules_procedure_for_the_service_processes.htm&release=264.0.0&type=5)**  
    A qualification rules procedure uses an expression set and a context definition to evaluate the qualification of a service process product. In the expression set version, use the decision table created for determining the service process product eligibility and the context definition’s tags as list variables in the expression’s steps.
- **[Add the Catalog and Qualification Rule Procedure Names in Action Launcher Properties](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_add_the_catalog_and_qualification_rule_procedure_names_in_action_launcher_properties.htm&release=264.0.0&type=5)**  
    To make the qualified service process products visible to your users and customers on the Action Launcher component, add the names of the service catalog and expression set in the properties of the Action Launcher. Your service agents can search for and invoke the service process products that are defined using Service Process Studio and cataloged using Product Catalog Management.
- **[Verify the Configured Eligibility Rules for Service Processes](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_verify_the_configured_eligibility_rules_for_service_processes.htm&release=264.0.0&type=5)**  
    Verify if the eligibility rules that you set for qualifying the service process products for your users and customers work as expected.