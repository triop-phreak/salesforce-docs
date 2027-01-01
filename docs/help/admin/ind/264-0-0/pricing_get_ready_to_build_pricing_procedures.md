---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a605867ec026e90a054141d951a68a8acee043234c3da5ffa0a9d08875560e43
title: Prerequisites to Build Pricing Procedures
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_get_ready_to_build_pricing_procedures.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_get_ready_to_build_pricing_procedures.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cdcf02765d70b50b1f139ca3a532d442e2f6f34313e681f6c0ccd1803b45db03
description: Before you begin creating pricing procedures and adding elements to them, ensure you have completed these prerequisites. Understanding the fundamentals is crucial for successful implementation and operation of your pricing strategies.
products:
  - Revenue Cloud
release: "264"
---
# Prerequisites to Build Pricing Procedures

Before you begin creating pricing procedures and adding elements to them, ensure you have completed these prerequisites. Understanding the fundamentals is crucial for successful implementation and operation of your pricing strategies.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d71759e80">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d71759e80 ">To create context definitions:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d71759e80 ">
            <p style="margin-bottom:0;">Salesforce Pricing Design Time</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d71759e80 ">To create, edit, and activate a decision table in Salesforce Pricing:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d71759e80 ">Salesforce Pricing Design Time</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d71759e80 ">To create, update, and delete pricing procedures:</td>


          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d71759e80 ">Salesforce Pricing Design Time </td>


        </tr>
      </tbody>
    </table>

- **[Decision Tables](https://help.salesforce.com/s/articleView?id=ind.pricing_create_or_use_predefined_lookup_tables.htm&release=264.0.0&type=5)**  
    Decision tables are essential as they match your input values with the input rows in a decision table, returning the matching row’s output pricing element that uses it in a pricing procedure.
- **[Context Definitions](https://help.salesforce.com/s/articleView?id=ind.pricing_create_context_definitions.htm&release=264.0.0&type=5)**  
    Context definitions contain the necessary information to run the pricing process. This includes the relationship between nodes and their structure, attributes, context tags, and mapping. Mapping defines the nodes and attributes with the correct input data from Salesforce objects. The pricing procedure runs with its associated tags and writes the results back to the context definition that the tags belong to. A crucial point to remember is that a context tag can’t have the same name as the decision table's label or API name.
- **[Add Products as Price Book Entries](https://help.salesforce.com/s/articleView?id=ind.pricing_add_products_as_price_book_entries.htm&release=264.0.0&type=5)**  
    Record each product or service you sell as a product in Revenue Cloud. These products, also referred to as line items, have a specific selling price and are added as entries to a price book.
- **[Configure a Product Selling Model for Your Products](https://help.salesforce.com/s/articleView?id=ind.pricing_configure_product_selling_model_for_your_products.htm&release=264.0.0&type=5)**  
    Product selling models define how products are sold—be it one-time, term-defined, or evergreen subscriptions. They provide flexibility in managing diverse product offerings and streamline how those products are quoted, ordered, and renewed within a revenue management system. These models are crucial for accurately representing different sales approaches for your products.
- **[Create Constant Resources](https://help.salesforce.com/s/articleView?id=ind.pricing_create_constant_resource.htm&release=264.0.0&type=5)**  
    If your variables lack context tags, create a constant resource to serve as a placeholder for fixed values in your pricing procedures. Constants are used for inputs, outputs, and other values passed from a pricing element.