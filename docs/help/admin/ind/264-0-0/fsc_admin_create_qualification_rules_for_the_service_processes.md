---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8f4a53a8cb123a4e36891c7205fedb1d97dc5374deaebf3399e86873ef9cac0f
title: Create Qualification Rules for Service Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_create_qualification_rules_for_the_service_processes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_qualification_rules_for_the_service_processes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0763f39c868755d3329886e592cd751e3442cc9f30e1fdb5713593b5d8a6f987
description: Control the visibility of service processes to your customers and users by creating qualification rules. To create a qualification rule, enter values for the input criteria that the service process product must meet to be qualified. Customers and users can see service process products when the service process products meet the qualification criteria.
products:
  - Financial Services
release: "264"
---
# Create Qualification Rules for Service Processes

Control the visibility of service processes to your customers and users by creating qualification rules. To create a qualification rule, enter values for the input criteria that the service process product must meet to be qualified. Customers and users can see service process products when the service process products meet the qualification criteria.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the <a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_prerequisites_configure_eligibility_rules_user_access_control_service_processes.htm&amp;release=264.0.0&amp;type=5" title="To configure eligibility rules and access control for your service processes, you must first make the service processes available as service process products. You can list service processes as products by syncing service process definitions in Service Process Studio to Product Catalog Management. Before you sync service process definitions, review these considerations.">required licenses</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d131811e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d131811e72 ">To create a qualification rule:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d131811e72 ">Product Catalog Management Designer</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Product Catalog Management**.
2. Click **Qualification Rules**.
3. From the list of Qualification Decision Tables, select the SvcProcessEligibility decision table.
4. On the Table tab on the decision table page, click **View Object Record Page**.
5. On the Product Qualifications list view page, select **New**.
6. Enter the values for the input criteria.
    
    In this example, create a qualification rule for each service process product that you want to qualify.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note As of Spring ‘24, the Action Launcher doesn’t qualify service processes if they’re configured for eligibility based on product categories and subcategories.
    
    Here are the qualification rules for the service process products.![qualification rule](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_eligibility_rules/qual_rule_1.png)![qualification rule](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_eligibility_rules/qual_rule_2.png)![qualification rule](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_eligibility_rules/qual_rule_3.png)![qualification rule](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_eligibility_rules/qual_rule_4.png)![qualification rule](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_eligibility_rules/qual_rule_5.png)
7. Save your changes.
    
    Here’s the decision table for the service process products with their corresponding qualification criteria.![decision table rule criteria](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_eligibility_rules/decision_table_rule_criteria.png)

#### See Also

- [Create a Qualification Rule for a Product](https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_a_qual_rule_for_product.htm&type=5&language=en_US)