---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a42e91233f7d0fdd5e9ad6d4f10197111a4e3a77f503325387fca90dc17cd67b
title: Create a Service Process Eligibility Decision Table
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_create_a_service_process_eligibility_decision_table.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_a_service_process_eligibility_decision_table.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 62bc8d5336111769bf81e31098dca47bdfb79b10c3f286d1a959012cd0c5cb27
description: Use a decision table and a rule object that contains the rules that the decision table uses to determine the service process products qualification.
products:
  - Financial Services
release: "264"
---
# Create a Service Process Eligibility Decision Table

Use a decision table and a rule object that contains the rules that the decision table uses to determine the service process products qualification.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the <a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_prerequisites_configure_eligibility_rules_user_access_control_service_processes.htm&amp;release=264.0.0&amp;type=5" title="To configure eligibility rules and access control for your service processes, you must first make the service processes available as service process products. You can list service processes as products by syncing service process definitions in Service Process Studio to Product Catalog Management. Before you sync service process definitions, review these considerations.">required licenses</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d49851e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49851e72 ">To create, edit, and activate a decision table:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49851e72 ">Product Catalog Management Designer</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Product Catalog Management**.
2. Click **Qualification Rules**.
3. To create a decision table, click **New**.
4. Enter SvcProcessEligibilityTable as the name.
5. In Source Object, select **Product Qualification**.
    
    The Product Qualification object contains the rules for the decision table. Use one source object for one decision table.
6. In Filter Result By, select **Any Value**.
7. In Usage Type, select **Product Qualification**.
8. Click **Next**.
9. Select the input fields and an operator for each input field.
    
    In this example, as we’re qualifying the service process product based on the customer’s rating and the agent’s department, select Department\_c, Rating\_c, and ProductId as the input fields.
    
    ![input fields for eligibility table](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_eligibility_rules/input_fields_1.png)
    
    ![input fields for eligibility table](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_eligibility_rules/input_fields_2.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note Department\_c and Rating\_c are custom fields of the Text data type. To see these fields in the decision table, create these fields in the Product Qualification object.
10. Select **IsQualified** as the output field.
    
    You can’t select a picklist (multi-select) type field as an output field. For the fields that aren’t selected as either Required Input or Required Output, leave those fields as Don't Use.
    
    ![output field for eligibility table](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_eligibility_rules/output_field.png)
11. Click **Next**.
12. For Define Conditions Logic, select **All conditions are met (AND)**.
13. Save your changes.
14. Activate the decision table.

#### See Also

- [Create a Decision Table for a Product](https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_dt_for_product.htm&type=5&language=en_US)
- [Activate the Decision Table for a Product](https://help.salesforce.com/s/articleView?id=ind.product_catalog_activate_dt_for_a_product.htm&type=5&language=en_US)
- [Create Custom Fields](https://help.salesforce.com/s/articleView?id=platform.adding_fields.htm&type=5&language=en_US)