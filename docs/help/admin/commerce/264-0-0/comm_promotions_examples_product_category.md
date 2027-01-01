---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b2f68e15722f9104b995337fa1b083cee3eaa562211c3b6ab17f18e8e8547cbf
title: Product Category Promotion Examples
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_promotions_examples_product_category.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_promotions_examples_product_category.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9253e06a37ea9e15f4a272899b57539a3c94117f0c45a3861ce81fb1c347b1c8
description: To create different types of promotions for products in a product category, use these discount and qualifier settings.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Product Category Promotion Examples

To create different types of promotions for products in a product category, use these discount and qualifier settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)

Note Configuring many category-based promotions can affect performance. See [Considerations for Commerce Promotions in B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_promotions_get_to_know.htm&release=264.0.0&type=5 "Optimize your B2B store promotions by considering key factors such as discount configuration, application timing, eligible recipients, and coupon requirements. Effective promotions can drive purchases and enhance customer loyalty.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:14.285714285714285%">
        <col style="width:14.285714285714285%">
        <col style="width:14.285714285714285%">
        <col style="width:14.285714285714285%">
        <col style="width:14.285714285714285%">
        <col style="width:14.285714285714285%">
        <col style="width:14.285714285714285%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d20396e82">
            <strong class="uicontrol">Customer Buys</strong>
          </th>
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d20396e88">
            <strong class="uicontrol">Customer Receives</strong>
          </th>
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d20396e94">
            <strong class="uicontrol">Discount Target</strong>
          </th>
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d20396e100">
            <strong class="uicontrol">Discount Adjustment Type</strong>
          </th>
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d20396e106">
            <strong class="uicontrol">Qualifier</strong>
          </th>
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d20396e113">
            <strong class="uicontrol">Qualifier Rule</strong>
          </th>
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d20396e119">
            <strong class="uicontrol">Example</strong>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Customer Buys" class="slds-cell-wrap" rowspan="5" style="text-align:center;vertical-align:top;" headers="d20396e82 ">Anything</td>

          <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e88 ">Percent off products from Category A</td>

          <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e94 ">Category A</td>

          <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e100 ">Percentage Discount</td>

          <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e106 ">—</td>

          <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e113 ">—</td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e119 ">Receive 10% off any product from the Imports category. </td>

        </tr>
        <tr class="">
          <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e88 ">Fixed amount off a line item of products from Category A</td>

          <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e94 ">Category A</td>

          <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e100 ">Fixed Amount off Line Item Total</td>

          <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e106 ">—</td>

          <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e113 ">—</td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e119 ">Receive a $10 discount on a line item of products from the Imports category.
          </td>

        </tr>
        <tr class="">
          <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e88 ">Fixed amount off a product unit from Category A</td>

          <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e94 ">Category A</td>

          <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e100 ">Fixed Amount off Unit Price</td>

          <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e106 ">—</td>

          <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e113 ">—</td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e119 ">Receive a $10 discount on a product unit from the Imports category. </td>

        </tr>
        <tr class="">
          <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e88 ">Fixed price for any product from Category A</td>

          <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e94 ">Category A</td>

          <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e100 ">Fixed Price</td>

          <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e106 ">—</td>

          <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e113 ">—</td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e119 ">Receive a product from the Imports category for $25.</td>

        </tr>
        <tr class="">
          <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e88 ">Fixed price for a set of products from Category A </td>

          <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e94 ">Category A</td>

          <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e100 ">Total Fixed Price (Quantity limit required)</td>

          <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e106 ">—</td>

          <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e113 ">—</td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e119 ">Receive two products from the Imports category for $50.</td>

        </tr>
        <tr class="">
          <td data-label="Customer Buys" class="slds-cell-wrap" rowspan="5" style="text-align:center;vertical-align:top;" headers="d20396e82 ">X worth of any product</td>

          <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e88 ">Percent off products from Category A</td>

          <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e94 ">Category A</td>

          <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e100 ">Percentage Discount</td>

          <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e106 ">—</td>

          <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e113 ">Minimum Amount X </td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e119 ">Spend $50 to receive 10% off products from the Imports category.</td>

        </tr>
        <tr class="">
          <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e88 ">Fixed amount off a line item of products from Category A</td>

          <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e94 ">Category A</td>

          <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e100 ">Fixed Amount off Line Item Total</td>

          <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e106 ">—</td>

          <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e113 ">Minimum Amount X </td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e119 ">Spend $50 to receive $10 off a line item of products from the Imports category.
          </td>

        </tr>
        <tr class="">
          <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e88 ">Fixed amount off a product unit from Category A</td>

          <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e94 ">Category A</td>

          <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e100 ">Fixed Amount off Unit Price</td>

          <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e106 ">—</td>

          <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e113 ">Minimum Amount X </td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e119 ">Spend $50 to receive $5 off a product unit from the Imports category. </td>

        </tr>
        <tr class="">
          <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e88 ">Fixed price for any product from Category A</td>

          <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e94 ">Category A</td>

          <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e100 ">Fixed Price</td>

          <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e106 ">—</td>

          <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e113 ">Minimum Amount X </td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e119 ">Spend $50 to receive a product from the Imports category for $10. </td>

        </tr>
        <tr class="">
          <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e88 ">Fixed price for a set of products from Category A </td>

          <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e94 ">Category A</td>

          <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e100 ">Total Fixed Price (Quantity limit required)</td>

          <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e106 ">—</td>

          <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e113 ">Minimum Amount X </td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e119 ">Spend $50 to receive 3 products from the Imports category for $20. </td>

        </tr>
        <tr class="">
          <td data-label="Customer Buys" class="slds-cell-wrap" rowspan="5" style="text-align:center;vertical-align:top;" headers="d20396e82 ">X units of Product A</td>

          <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e88 ">Percent off products from Category B</td>

          <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e94 ">Category B</td>

          <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e100 ">Percentage Discount</td>

          <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e106 ">Product A</td>

          <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e113 ">Minimum Quantity X </td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e119 ">Buy 5 units of Alpine Medium Roast coffee beans to receive 10% off products from
            the Coffee Machine category. </td>

        </tr>
        <tr class="">
          <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e88 ">Fixed amount off a line item of products from Category B</td>

          <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e94 ">Category B</td>

          <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e100 ">Fixed Amount off Line Item Total</td>

          <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e106 ">Product A</td>

          <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e113 ">Minimum Quantity X </td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e119 ">Buy 5 units of Alpine Medium Roast coffee beans to receive $20 off a line item of
            products from the Coffee Machine category. </td>

        </tr>
        <tr class="">
          <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e88 ">Fixed amount off a product unit from Category B</td>

          <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e94 ">Category B</td>

          <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e100 ">Fixed Amount off Unit Price</td>

          <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e106 ">Product A</td>

          <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e113 ">Minimum Quantity X </td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e119 ">Buy 5 units of Alpine Medium Roast coffee beans to receive $10 off a product unit
            from the Coffee Machine category. </td>

        </tr>
        <tr class="">
          <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e88 ">Fixed price for any product from Category B</td>

          <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e94 ">Category B</td>

          <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e100 ">Fixed Price</td>

          <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e106 ">Product A</td>

          <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e113 ">Minimum Quantity X </td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e119 ">Buy 5 units of Alpine Medium Roast coffee beans to receive a product from the
            Coffee Machine category for $50. </td>

        </tr>
        <tr class="">
          <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e88 ">Fixed price for a set of products from Category B </td>

          <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e94 ">Category B</td>

          <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e100 ">Total Fixed Price (Quantity limit required)</td>

          <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e106 ">Product A</td>

          <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e113 ">Minimum Quantity X </td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e119 ">Buy 5 units of Alpine Medium Roast coffee beans to receive 2 products from the
            coffee machine category for $100. </td>

        </tr>
        <tr class="">
          <td data-label="Customer Buys" class="slds-cell-wrap" rowspan="5" style="text-align:center;vertical-align:top;" headers="d20396e82 ">X worth of Product A</td>

          <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e88 ">Percent off products from Category B</td>

          <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e94 ">Category B</td>

          <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e100 ">Percentage Discount</td>

          <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e106 ">Product A </td>

          <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e113 ">Minimum Amount X </td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e119 ">Buy $50 worth of Alpine Medium Roast coffee beans to receive 10% off products
            from the coffee machine category. </td>

        </tr>
        <tr class="">
          <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e88 ">Fixed amount off a line item of products from Category B</td>

          <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e94 ">Category B</td>

          <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e100 ">Fixed Amount off Line Item Total</td>

          <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e106 ">Product A </td>

          <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e113 ">Minimum Amount X </td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e119 ">Buy $50 worth of Alpine Medium Roast coffee beans to receive $20 off a line item
            of products from the coffee machine category. </td>

        </tr>
        <tr class="">
          <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e88 ">Fixed amount off a product unit from Category B</td>

          <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e94 ">Category B</td>

          <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e100 ">Fixed Amount off Unit Price</td>

          <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e106 ">Product A </td>

          <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e113 ">Minimum Amount X </td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e119 ">Buy $50 worth of Alpine Medium Roast coffee beans to receive $10 off a product
            unit from the coffee machine category.</td>

        </tr>
        <tr class="">
          <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e88 ">Fixed price for any product from Category B</td>

          <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e94 ">Category B</td>

          <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e100 ">Fixed Price</td>

          <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e106 ">Product A</td>

          <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e113 ">Minimum Amount X </td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e119 ">Buy $50 worth of Alpine Medium Roast coffee beans to receive a product from the
            coffee machine category for $50. </td>

        </tr>
        <tr class="">
          <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e88 ">Fixed price for a set of products from Category B </td>

          <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e94 ">Category B</td>

          <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e100 ">Total Fixed Price (Quantity limit required)</td>

          <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e106 ">Product A</td>

          <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e113 ">Minimum Amount X </td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e119 ">Buy $50 worth of Alpine Medium Roast coffee beans to receive 2 products from the
            coffee machine category for $100. </td>

        </tr>
        <tr class="">
          <td data-label="Customer Buys" class="slds-cell-wrap" rowspan="5" style="text-align:center;vertical-align:top;" headers="d20396e82 ">X products from Category A</td>

          <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e88 ">Percent off products from Category A</td>

          <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e94 ">Category A</td>

          <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e100 ">Percentage Discount</td>

          <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e106 ">Category A </td>

          <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e113 ">Minimum Quantity X </td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e119 ">Buy 5 products from the Imports category to receive 10% off products from the
            Imports category.</td>

        </tr>
        <tr class="">
          <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e88 ">Fixed amount off a line item of products from Category A</td>

          <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e94 ">Category A</td>

          <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e100 ">Fixed Amount off Line Item Total</td>

          <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e106 ">Category A </td>

          <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e113 ">Minimum Quantity X </td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e119 ">Buy 5 products from the Imports category to receive $10 off a line item of
            products from the Imports category. </td>

        </tr>
        <tr class="">
          <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e88 ">Fixed amount off a product unit from Category A</td>

          <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e94 ">Category A</td>

          <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e100 ">Fixed Amount off Unit Price</td>

          <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e106 ">Category A </td>

          <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e113 ">Minimum Quantity X </td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e119 ">Buy 5 products from the Imports category to receive $10 off a product unit from
            the Imports category. </td>

        </tr>
        <tr class="">
          <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e88 ">Fixed price for any product from Category A</td>

          <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e94 ">Category A</td>

          <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e100 ">Fixed Price</td>

          <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e106 ">Category A </td>

          <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e113 ">Minimum Quantity X </td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e119 ">Buy 5 products from the Imports category to receive a product from the Imports
            category for $10. </td>

        </tr>
        <tr class="">
          <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e88 ">Fixed price for a set of products from Category A </td>

          <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e94 ">Category A</td>

          <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e100 ">Total Fixed Price (Quantity limit required)</td>

          <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e106 ">Category A </td>

          <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e113 ">Minimum Quantity X </td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e119 ">Buy 5 products from the Imports category to receive two products from the Imports
            category for $20. </td>

        </tr>
        <tr class="">
          <td data-label="Customer Buys" class="slds-cell-wrap" rowspan="5" style="text-align:center;vertical-align:top;" headers="d20396e82 ">X worth of products from Category A</td>

          <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e88 ">Percent off products from Category A</td>

          <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e94 ">Category A</td>

          <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e100 ">Percentage Discount</td>

          <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e106 ">Category A </td>

          <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e113 ">Minimum Amount X </td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e119 ">Buy $50 worth of products from the Imports category to receive 10% off products
            from the Imports category. </td>

        </tr>
        <tr class="">
          <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e88 ">Fixed amount off a line item of products from Category A</td>

          <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e94 ">Category A</td>

          <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e100 ">Fixed Amount off Line Item Total</td>

          <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e106 ">Category A </td>

          <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e113 ">Minimum Amount X </td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e119 ">Buy $50 worth of products from the Imports category to receive $10 off a line
            item of products from the Imports category. </td>

        </tr>
        <tr class="">
          <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e88 ">Fixed amount off a product unit from Category A</td>

          <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e94 ">Category A</td>

          <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e100 ">Fixed Amount off Unit</td>

          <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e106 ">Category A </td>

          <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e113 ">Minimum Amount X </td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e119 ">Buy $50 worth of products from the Imports category to receive $10 off a product
            unit from the Imports category. </td>

        </tr>
        <tr class="">
          <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e88 ">Fixed price for any product from Category A</td>

          <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e94 ">Category A</td>

          <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e100 ">Fixed Price</td>

          <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e106 ">Category A </td>

          <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e113 ">Minimum Amount X </td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e119 ">Buy $50 worth of products from the Imports category to receive a product from the
            Imports category for $10. </td>

        </tr>
        <tr class="">
          <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e88 ">Fixed price for a set of products from Category A </td>

          <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e94 ">Category A</td>

          <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e100 ">Total Fixed Price (Quantity limit required)</td>

          <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e106 ">Category A </td>

          <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e113 ">Minimum Amount X </td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20396e119 ">Buy $50 worth of products from the Imports category to receive two products from
            the Imports category for $20. </td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Commerce Promotions](https://help.salesforce.com/s/articleView?id=commerce.comm_promotions_create_manage.htm&release=264.0.0&type=5 "Enhance your B2B store by adding customized promotions. Create segments, discounts, qualifiers, and coupons for the right customers to receive the right deals. Highlight promotions for eligible customers on store pages and during checkout to boost engagement and sales.")