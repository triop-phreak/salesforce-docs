---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f5fa2df51c05e9f87da0decfb816425459a2964665285433952aa6181351659
title: Create a Qualification Rules Procedure for Service Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_create_a_qualification_rules_procedure_for_the_service_processes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_a_qualification_rules_procedure_for_the_service_processes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 41034462345886ec421e872613a230cd9942ebbf053581ebf17f7e71bad97b70
description: A qualification rules procedure uses an expression set and a context definition to evaluate the qualification of a service process product. In the expression set version, use the decision table created for determining the service process product eligibility and the context definition’s tags as list variables in the expression’s steps.
products:
  - Financial Services
release: "264"
---
# Create a Qualification Rules Procedure for Service Processes

A qualification rules procedure uses an expression set and a context definition to evaluate the qualification of a service process product. In the expression set version, use the decision table created for determining the service process product eligibility and the context definition’s tags as list variables in the expression’s steps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the <a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_prerequisites_configure_eligibility_rules_user_access_control_service_processes.htm&amp;release=264.0.0&amp;type=5" title="To configure eligibility rules and access control for your service processes, you must first make the service processes available as service process products. You can list service processes as products by syncing service process definitions in Service Process Studio to Product Catalog Management. Before you sync service process definitions, review these considerations.">required licenses</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d95291e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d95291e72 ">To create a qualification rule procedure:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d95291e72 ">Product Catalog Management Designer</td>

          </tr>
        </tbody>
      </table>

1. On the Product Catalog Management app’s home page, click **Qualification Rule Procedures**.
2. On the Qualification Procedures list view page, click **New**.
3. Specify these details:
    1. Enter AccountUserQualificationProcedure as the name.
    2. Select **Product Qualification** as the usage type.
    3. Select **AccountUserContext** as the context definition.
    4. Save your changes.
4. From the Qualification Procedures list view, select the **AccountUserQualificationProcedure** qualification rule procedure.
5. To open the qualification procedure in the expression set builder canvas, click the qualification procedure under Qualification Procedure Versions.
    
    ![qualification procedure](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_eligibility_rules/qualification_procedure.png)
6. On the Expression Set Builder canvas, click the plus icon, and then click **Evaluate Qualification** for a qualification rule.
    
    You can also drag the element from the Elements panel.
7. In Lookup Table Details, select **SvcProcessEligibilityTable**.
8. Provide the input and output parameters.
    
    Here are the input and output parameters for the qualification rule procedure.![qualification rule procedure input and output parameters](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_eligibility_rules/qual_proc_input_output_params.png)
9. Save your changes.
10. Activate the qualification rule procedure.

#### See Also

- [Create a Qualification Rule Procedure for a Product](https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_qual_rule_procedure_for_product.htm&type=5&language=en_US)