---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 95cbefdc628d253927a4a6d92a8c757189099bdb0acb2b0127c9d973b465aa1c
title: Create a Decision Table That Uses a Standard Evaluation Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_create_dt_for_product.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_dt_for_product.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 241890aef60e91dc50a8caad3b6ba6990e28db255f14bb0209cb4ce7603a7ee1
description: If you use Product Qualification, Product Disqualification, Product Category Qualification, or Product Category Disqualification objects to store the evaluation criteria, use predefined templates to easily create decision tables.
products:
  - Revenue Cloud
release: "264"
---
# Create a Decision Table That Uses a Standard Evaluation Object

If you use Product Qualification, Product Disqualification, Product Category Qualification, or Product Category Disqualification objects to store the evaluation criteria, use predefined templates to easily create decision tables.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d50225e62">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d50225e62 ">To create a decision table:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d50225e62 ">
              <p>
                <span>Manage Product Catalog</span>
              </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Rules Engine Designer</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d50225e62 ">To use a decision table: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d50225e62 ">Rules Engine Runtime</td>

          </tr>
        </tbody>
      </table>

1. From the Product Catalog Management app’s home page, click **Qualification Rules**.
2. From the Qualification Decision Tables page, click **New**.
    
    The Basic Details page appears.
3. On the Basic Details page:
    1. Enter a name, API name, and description.
        
        ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_tip.png)
        
        Tip Add the purpose of the decision table to the decision table name to specify whether the decision table is meant for qualification or disqualification. For example, if you’re creating a qualification decision table for furniture, name the decision table FurnitureQualify.
    2. Select an application usage type.
        
        To create a decision table for product qualification or disqualification, select Product Qualification. To create a decision table for product category qualification or disqualification, select Product Category Qualification.
    3. Select a template.
    4. Click **Save & Next**.
4. On the Preview & Save page, click **Finish**.
5. Click **Edit**.
    
    The Basic Details page appears.
6. Based on the number of records in your decision table, select a decision table type.
    
    If the number of records in the decision table is less than 100,000, select **Standard**. If the number of records in the decision table exceeds 100,000, select **Advanced**.
7. Retain the application usage type.
8. Click **Save & Next**.
    
    The Condition & Results page appears.
9. Retain the default source object.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note Skip the Related Objects field because rules are defined on only the source object.
10. To narrow down rows from the source object, add filters.
    1. Click **Source Filter**.
    2. To add a filter, click **Add Filter**, and then select a source object field, operator, and a value.
    3. If you add more than one filter, use the Filter Logic field to specify the logic by using AND or OR.
11. In the Conditions section, add the fields that you want to use as input. To add a field:
    
    1. Click **Add Condition**.
    2. In the Source Object Field, select the field name.
    3. Select an operator.
        
        The operator determines how a particular field from the business rule evaluates a record or a user-specified value.
    4. If necessary, set the condition as optional.
    
    To know about the permissible number of input and output fields, see [Considerations for Creating Decision Tables](https://help.salesforce.com/s/articleView?id=ind.decision_table_limits.htm&type=5&language=en_US).
12. Select a condition type.
    
    When you use custom logic, the Number column indicates the sequence number of the fields. For example, you have three input fields and you want to use custom logic that provides output when fields 1 and 2 match or when field 3 matches, specify the condition as: (1 AND 2) OR 3.
13. In the Results section, ensure that the IsQualified field or the IsDisqualified field is available.
    
    For a decision table used for product or category qualification, ensure that IsQualified is available. For a decision table used for product or category disqualification, ensure that IsDisqualified is available.
14. In the Results section, add other fields that you want in the decision table output. To add a field:
    1. Click **Add Results**.
    2. In the Source Object Field, select the field name.
15. Click **Save & Next**.
    
    The Behaviours page appears.
16. In the Filter Result By field, select **First Match**.
17. If necessary, select an input or output field by which records must be sorted and then select the sort order.
18. To consider columns with null values during lookup, select **Consider Null Values for Lookup**.
    
    See [How Null Values Work in Decision Tables](https://help.salesforce.com/s/articleView?id=ind.bre_null_values_dt.htm&type=5&language=en_US).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note The Consider Null Values for Lookup option is available only when the decision table type is standard.
19. Click **Save & Next**.
    
    The Preview & Save page appears.
20. On the Preview & Save page, review the information, including the conditions and preview records, and then click **Finish**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note If you used custom fields in decision tables, use change sets or package manager to first deploy the custom fields to your destination org before you deploy the decision tables.

#### See Also

- [Create a Decision Table](https://help.salesforce.com/s/articleView?id=ind.create_a_decision_table.htm&type=5&language=en_US)
- [Decision Tables for Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.decision_tables.htm&type=5&language=en_US)
- [Decision Table Limits](https://help.salesforce.com/s/articleView?id=ind.decision_table_limits.htm&type=5&language=en_US)
- [Input Field Conditions in Decision Tables](https://help.salesforce.com/s/articleView?id=ind.input_field_conditions_in_decision_tables.htm&type=5&language=en_US)
- [Supported Data Types and Operators in Decision Tables](https://help.salesforce.com/s/articleView?id=ind.supported_data_types_and_operators_in_decision_tables.htm&type=5&language=en_US)