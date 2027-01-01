---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 459a3cb4c6f64f6f61f7a0ee7c1a2362b091976cc0bbf8ddfe19ea47e1f91073
title: Configure Item Data Graph for the Maximize Revenue Recommender
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_setup_item_dg_for_max_rev.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_item_dg_for_max_rev.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1134bc907291bd03262f09d7f43771bdf05f6d8ad38a66502f9e75523f679222
description: When configuring an item data graph for use with the Maximize Revenue recommender, make sure to include these related objects and fields. The Maximize Revenue recommender uses the Product Sales calculated insight. Configure the insight before creating the item data graph.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Configure Item Data Graph for the Maximize Revenue Recommender

When configuring an item data graph for use with the Maximize Revenue recommender, make sure to include these related objects and fields. The Maximize Revenue recommender uses the Product Sales calculated insight. Configure the insight before creating the item data graph.

Use the instructions in the [Create a Data Graph](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_data_graph.htm&language=en_US) Data 360 documentation to create a near real-time item data graph.

1. Configure the Product Sales calculated insight.
    
    The Maximize Revenue recommender uses the SQL code included in the calculated insight. See [Configure the Top Sellers Standard Insight for Rule-Based Recommenders](https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_ci_standard_product_sales.htm&release=264.0.0&type=5 "Salesforce Personalization enables you to generate recommendations using controlled business logic. Using a rule-based recommender, you can provide recommendations for top selling, most viewed, co-bought, or co-browsed products, and much more. To rank and sort recommendable content, rule-based recommendations rely on inputs from calculated insights that you add to the item data graph.").
2. Create the data graph using these related objects and fields.
    
    Unit Price and Image URL are custom fields. If you don’t see them, add them. See [Add Custom Fields to the Goods Product Data Model Object](https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_add_custom_fields_to_goods_product_dmo.htm&release=264.0.0&type=5 "If you want to use the Salesforce Personalization Maximize Revenue recommender for a retail configuration, add these fields to the Goods Product data model object.").
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:27.027027027027025%">
              <col style="width:27.027027027027025%">
              <col style="width:45.945945945945944%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19055e69">Related Object</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19055e71">Field Name</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19055e73">Field API Name</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Related Object" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d19055e69 ">Goods Product</td>
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d19055e71 ">Product SKU</td>
                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d19055e73 ">ProductSKU__c</td>
              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d19055e71 ">Primary Product Category</td>
                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d19055e73 ">PrimaryProductCategory__c</td>
              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d19055e71 ">Name</td>
                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d19055e73 ">Name__c</td>
              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d19055e71 ">Description</td>
                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d19055e73 ">Description__c</td>
              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d19055e71 ">Is Sellable</td>
                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d19055e73 ">IsSellable__c</td>
              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d19055e71 ">Unit Price</td>
                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d19055e73 ">UnitPrice__c</td>
              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d19055e71 ">Image URL</td>
                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d19055e73 ">ImageUrl__c</td>
              </tr>
            </tbody>
          </table>
3. Add the calculated insight containing the required SQL code to the item data graph.
4. Add the SalesOrderProductEngagement related object and TotalSoldUnits field to the data graph.
5. To view the JSON blob structure, click **Preview**.
6. Click **Save and Build**.