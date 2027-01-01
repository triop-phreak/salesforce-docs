---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 03724698ae272ccd002ba7fa9ac3aa38626a69e9a966aa577ce6009b8bf8c4f7
title: Create a Qualification Rule Procedure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_create_qual_rule_procedure_for_product.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_qual_rule_procedure_for_product.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 757d7beaf208ef77107e52c55e77188092fae1791dcf4e1825028a6bcd857458
description: A qualification rule procedure contains qualification procedure elements that evaluate the rules in a decision table. The procedure accepts a list of categories and products as input and returns the list of products and categories along with their qualification or disqualification information as output.
products:
  - Revenue Cloud
release: "264"
---
# Create a Qualification Rule Procedure

A qualification rule procedure contains qualification procedure elements that evaluate the rules in a decision table. The procedure accepts a list of categories and products as input and returns the list of products and categories along with their qualification or disqualification information as output.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d184651e59">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d184651e59 ">To create a qualification rule procedure:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d184651e59 ">
              <span>Manage Product Catalog</span>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d184651e59 ">To use a decision table: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d184651e59 ">Rules Engine Runtime</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d184651e59 ">To create a context definition:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d184651e59 ">
              <span>Context Service Admin</span>
            </td>

          </tr>
        </tbody>
      </table>

As part of your qualification rule design, you can choose to use an existing qualification rule procedure. Many organizations have an existing qualification rule that you can add to. Alternatively, you can choose to create a new qualification rule.

Before you begin, ensure that the context tags for all input variables (required and optional) and all output variables in the decision tables are mapped to the right objects in your context definition. See [Add Context Mapping](https://help.salesforce.com/s/articleView?id=ind.context_service_add_context_mapping.htm&type=5&language=en_US).

To create a qualification rule procedure, follow these instructions:

1. From the Product Catalog Management app’s home page, click **Qualification Rules Procedures**.
2. From the Qualification Procedures list view page, click **New**.
3. In the New Qualification Procedure window, specify these details:
    1. Enter a name for the qualification procedure.
    2. Select a usage type. To qualify and disqualify both products and product categories, select Product Qualification. To qualify or disqualify only product categories, select Product Category Qualification.
        
        If you’re creating a qualification procedure for Product Discovery, select Product Qualification as the usage type. You can’t select procedures with Product Category Qualification in Product Discovery Settings. To qualify or disqualify categories in Product Discovery, add category-level elements to a Product Qualification procedure.
    3. Select a context definition. Use the context definition selected on the Product Discovery Settings page.
4. Save your changes.
5. To open your qualification procedure in Expression Set Builder, on the Details tab, in the Qualification Procedure Versions section, click the name of the qualification procedure version.
    
    ![Click the qualification procedure under qualification procedure versions section](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_prod_qual_proc_version.png)
6. For each element that you want to add, perform these steps.
    
    To improve readability, we recommend that you add the elements for product category qualification and disqualification before the elements for product qualification and disqualification.
    
    1. On the Expression Set Builder canvas, click the ![Add component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_plus_icon.png) and then select the element. You can also drag an element from the Elements panel.
        
        ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_tip.png)
        
        Tip You can add multiple elements depending on the available decision tables. Make sure you add the correct decision table to the appropriate element. For example, if you have a qualification decision table Product Qualification DT, then associate the decision table with the Evaluate Qualification element.
    2. Find and select the required lookup table, and then select the input and output attributes.
        
        See [Attribute Mapping in Qualification Rule Procedures](https://help.salesforce.com/s/articleView?id=ind.product_catalog_attribute_mapping_in_qualification_rule_procedures.htm&release=264.0.0&type=5 "In your qualification rule procedures, you must map specific attributes from the context definition to the corresponding decision table fields based on the type of the qualification element. In addition, you must map your custom attributes that must be used to evaluate qualification.").
    3. Select the element, click ![Element Details in the left toolbar](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_element_details.png), and make sure that Include in Output is selected.
7. Click ![Expression Set Properties](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/expression_set_properties.jpg), and enter a rank.
8. Enter a start date and time that’s later than or same as the effective from date and time of the context definition.
9. Save your changes.
10. To check if the variables that you entered are accurate, simulate the qualification rule procedure.
    
    See [Simulate and Activate a Qualification Rule Procedure](https://help.salesforce.com/s/articleView?id=ind.product_catalog_simulate_and_activate_a_qualification_rule_procedure.htm&release=264.0.0&type=5 "Before you activate your qualification rule procedure, run simulations to test whether the rules you defined in the decision table are accurate and give you the desired output. If your rule procedure doesn’t work as expected, edit the values and simulate again. When you’re satisfied, activate the rule procedure version.").
11. Activate the qualification procedure.

- **[Attribute Mapping in Qualification Rule Procedures](https://help.salesforce.com/s/articleView?id=ind.product_catalog_attribute_mapping_in_qualification_rule_procedures.htm&release=264.0.0&type=5)**  
    In your qualification rule procedures, you must map specific attributes from the context definition to the corresponding decision table fields based on the type of the qualification element. In addition, you must map your custom attributes that must be used to evaluate qualification.

#### See Also

- [Simulate and Active a Qualification Rule Procedure](https://help.salesforce.com/s/articleView?id=ind.product_catalog_simulate_and_activate_a_qualification_rule_procedure.htm&release=264.0.0&type=5 "Before you activate your qualification rule procedure, run simulations to test whether the rules you defined in the decision table are accurate and give you the desired output. If your rule procedure doesn’t work as expected, edit the values and simulate again. When you’re satisfied, activate the rule procedure version.")