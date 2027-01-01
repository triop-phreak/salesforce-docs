---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1bc8399dd9c1c166a3f6e8c97d2e2b1351f5522c3e92ab3b9fb3d3150e394649
title: Decision Tables for Qualification Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_decision_tables_for_product_catalog_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_decision_tables_for_product_catalog_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7822fae3eaa57eae29d820793229539f3fd6b75663aee99b3bf3fa0d40b50b15
description: A decision table contains the criteria used for qualification and disqualification of products and product categories. Create a decision table for every type of qualification and disqualification that you want to configure.
products:
  - Revenue Cloud
release: "264"
---
# Decision Tables for Qualification Rules

A decision table contains the criteria used for qualification and disqualification of products and product categories. Create a decision table for every type of qualification and disqualification that you want to configure.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

As part of your qualification rule design, you can choose to use an existing qualification or disqualification decision table. Many organizations have existing decision tables for qualification rules that you can add to. Alternatively, you can chose to create a new decision table from a template.

To get started with decision tables for qualification rules, refer to these instructions:

- **[Create a Decision Table That Uses a Standard Evaluation Object](https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_dt_for_product.htm&release=264.0.0&type=5)**  
    If you use Product Qualification, Product Disqualification, Product Category Qualification, or Product Category Disqualification objects to store the evaluation criteria, use predefined templates to easily create decision tables.
- **[Create a Decision Table That Uses a Custom Evaluation Object](https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_decision_table_that_uses_custom_evaluation_object.htm&release=264.0.0&type=5)**  
    If you use a custom object to store the evaluation criteria, create a decision table without using the templates.
- **[Activate a Decision Table in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.product_catalog_activate_dt_for_a_product.htm&release=264.0.0&type=5)**  
    Before you use decision tables in qualification rule procedure elements, you must set the decision tables to active.