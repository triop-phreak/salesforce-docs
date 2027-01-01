---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e2c13d6cc0971fc8412356efcf6e96ee10879135ddf6370799d0e3705e05a2d0
title: Product Promotion Examples
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_promotions_examples_product.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_promotions_examples_product.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d524f1f872ed83897c0791769a198bab866adc8264ae767e9962c191cb773c81
description: To create different types of promotions for specific products, use these discount and qualifier settings.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Product Promotion Examples

To create different types of promotions for specific products, use these discount and qualifier settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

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
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d64780e72">
            <strong class="uicontrol">Customer Buys</strong>
          </th>
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d64780e78">
            <strong class="uicontrol">Customer Receives</strong>
          </th>
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d64780e84">
            <strong class="uicontrol">Discount Target</strong>
          </th>
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d64780e90">
            <strong class="uicontrol">Discount Adjustment Type</strong>
          </th>
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d64780e96">
            <strong class="uicontrol">Qualifier</strong>
          </th>
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d64780e103">
            <strong class="uicontrol">Qualifier Rule</strong>
          </th>
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d64780e109">
            <strong class="uicontrol">Example</strong>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Customer Buys" class="slds-cell-wrap" rowspan="5" style="text-align:center;vertical-align:top;" headers="d64780e72 ">Anything</td>

          <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e78 ">Percent off Product A</td>

          <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e84 ">Product A</td>

          <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e90 ">Percentage Discount</td>

          <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e96 ">—</td>

          <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e103 ">—</td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e109 ">Receive 10% off Alpine Medium Roast coffee beans. </td>

        </tr>
        <tr class="">
          <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e78 ">Fixed amount off a line item of Product A</td>

          <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e84 ">Product A</td>

          <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e90 ">Fixed Amount off Line Item Total</td>

          <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e96 ">—</td>

          <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e103 ">—</td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e109 ">Receive $10 off your total purchase of Alpine Medium Roast coffee beans. </td>

        </tr>
        <tr class="">
          <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e78 ">Fixed amount off each unit of Product A</td>

          <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e84 ">Product A</td>

          <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e90 ">Fixed Amount off Unit Price</td>

          <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e96 ">—</td>

          <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e103 ">—</td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e109 ">Receive $10 off each unit of Alpine Medium Roast coffee beans. </td>

        </tr>
        <tr class="">
          <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e78 ">Fixed price for Product A</td>

          <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e84 ">Product A</td>

          <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e90 ">Fixed Price</td>

          <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e96 ">—</td>

          <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e103 ">—</td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e109 ">Receive a unit of Alpine Medium Roast Coffee Beans for $10. </td>

        </tr>
        <tr class="">
          <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e78 ">Fixed price for a set of Product A </td>

          <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e84 ">Product A</td>

          <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e90 ">Total Fixed Price (Quantity limit required)</td>

          <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e96 ">—</td>

          <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e103 ">—</td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e109 ">Receive 3 units of Alpine Medium Roast Coffee Beans for $20. </td>

        </tr>
        <tr class="">
          <td data-label="Customer Buys" class="slds-cell-wrap" rowspan="5" style="text-align:center;vertical-align:top;" headers="d64780e72 ">X worth of any product</td>

          <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e78 ">Percent off Product A</td>

          <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e84 ">Product A</td>

          <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e90 ">Percentage Discount</td>

          <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e96 ">—</td>

          <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e103 ">Minimum Amount X </td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e109 ">Spend $50 to receive 10% off Alpine Medium Roast coffee beans. </td>

        </tr>
        <tr class="">
          <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e78 ">Fixed amount off a line item of Product A</td>

          <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e84 ">Product A</td>

          <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e90 ">Fixed Amount off Line Item Total</td>

          <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e96 ">—</td>

          <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e103 ">Minimum Amount X </td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e109 ">Spend $50 to receive $10 off Alpine Medium Roast coffee beans. </td>

        </tr>
        <tr class="">
          <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e78 ">Fixed amount off each unit of Product A</td>

          <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e84 ">Product A</td>

          <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e90 ">Fixed Amount off Unit Price</td>

          <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e96 ">—</td>

          <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e103 ">Minimum Amount X </td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e109 ">Spend $50 to receive $10 off each unit of Alpine Medium Roast coffee beans.
          </td>

        </tr>
        <tr class="">
          <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e78 ">Fixed price for Product A</td>

          <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e84 ">Product A</td>

          <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e90 ">Fixed Price</td>

          <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e96 ">—</td>

          <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e103 ">Minimum Amount X </td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e109 ">Spend $50 to receive a unit of Alpine Medium Roast Coffee Beans for $10. </td>

        </tr>
        <tr class="">
          <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e78 ">Fixed price for a set of Product A </td>

          <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e84 ">Product A</td>

          <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e90 ">Total Fixed Price (Quantity limit required)</td>

          <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e96 ">—</td>

          <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e103 ">Minimum Amount X </td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e109 ">Spend $50 to receive 3 units of Alpine Medium Roast Coffee Beans for $20.
          </td>

        </tr>
        <tr class="">
          <td data-label="Customer Buys" class="slds-cell-wrap" rowspan="5" style="text-align:center;vertical-align:top;" headers="d64780e72 ">X units of Product A</td>

          <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e78 ">Percent off Product A</td>

          <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e84 ">Product A</td>

          <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e90 ">Percentage Discount</td>

          <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e96 ">Product A</td>

          <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e103 ">Minimum Quantity X </td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e109 ">Buy 5 units of Alpine Medium Roast coffee beans to receive 10% off that product.
          </td>

        </tr>
        <tr class="">
          <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e78 ">Fixed amount off a line item of Product A</td>

          <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e84 ">Product A</td>

          <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e90 ">Fixed Amount off Line Item Total</td>

          <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e96 ">Product A</td>

          <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e103 ">Minimum Quantity X </td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e109 ">Buy 5 units of Alpine Medium Roast coffee beans to receive $10 off a line item of
            that product. </td>

        </tr>
        <tr class="">
          <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e78 ">Fixed amount off each unit of Product A</td>

          <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e84 ">Product A</td>

          <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e90 ">Fixed Amount off Unit Price</td>

          <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e96 ">Product A</td>

          <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e103 ">Minimum Quantity X </td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e109 ">Buy 5 units of Alpine Medium Roast coffee beans to receive $10 off each unit of
            that product. </td>

        </tr>
        <tr class="">
          <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e78 ">Fixed price for Product A</td>

          <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e84 ">Product A</td>

          <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e90 ">Fixed Price</td>

          <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e96 ">Product A</td>

          <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e103 ">Minimum Quantity X </td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e109 ">Buy 5 units of Alpine Medium Roast coffee beans to receive a unit of Alpine
            Medium Roast Coffee Beans for $10. </td>

        </tr>
        <tr class="">
          <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e78 ">Fixed price for a set of Product A </td>

          <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e84 ">Product A</td>

          <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e90 ">Total Fixed Price (Quantity limit required)</td>

          <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e96 ">Product A</td>

          <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e103 ">Minimum Quantity X </td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e109 ">Buy 5 units of Alpine Medium Roast coffee beans to receive 3 units of Alpine
            Medium Roast Coffee Beans for $20. </td>

        </tr>
        <tr class="">
          <td data-label="Customer Buys" class="slds-cell-wrap" rowspan="5" style="text-align:center;vertical-align:top;" headers="d64780e72 ">X worth of Product A</td>

          <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e78 ">Percent off Product A</td>

          <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e84 ">Product A</td>

          <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e90 ">Percentage Discount</td>

          <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e96 ">Product A </td>

          <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e103 ">Minimum Amount X </td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e109 ">Buy $50 worth of Alpine Medium Roast coffee beans to receive 10% off products
            from the coffee machine category. </td>

        </tr>
        <tr class="">
          <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e78 ">Fixed amount off a line item of Product A</td>

          <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e84 ">Product A</td>

          <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e90 ">Fixed Amount off Line Item Total</td>

          <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e96 ">Product A </td>

          <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e103 ">Minimum Amount X </td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e109 ">Buy $50 worth of Alpine Medium Roast coffee beans to receive 10% off that
            product. </td>

        </tr>
        <tr class="">
          <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e78 ">Fixed amount off each unit of Product A</td>

          <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e84 ">Product A</td>

          <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e90 ">Fixed Amount off Unit Price</td>

          <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e96 ">Product A </td>

          <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e103 ">Minimum Amount X </td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e109 ">Buy $50 worth of Alpine Medium Roast coffee beans to receive $10 off a line item
            of that product. </td>

        </tr>
        <tr class="">
          <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e78 ">Fixed price for Product A</td>

          <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e84 ">Product A</td>

          <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e90 ">Fixed Price</td>

          <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e96 ">Product A</td>

          <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e103 ">Minimum Amount X </td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e109 ">Buy $50 worth of Alpine Medium Roast coffee beans to receive a unit of that
            product for $10. </td>

        </tr>
        <tr class="">
          <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e78 ">Fixed price for a set of Product A </td>

          <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e84 ">Product A</td>

          <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e90 ">Total Fixed Price (Quantity limit required)</td>

          <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e96 ">Product A</td>

          <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e103 ">Minimum Amount X </td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e109 ">Buy $50 worth of Alpine Medium Roast coffee beans to receive 3 units of that
            product for $20. </td>

        </tr>
        <tr class="">
          <td data-label="Customer Buys" class="slds-cell-wrap" rowspan="5" style="text-align:center;vertical-align:top;" headers="d64780e72 ">X products from Category A</td>

          <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e78 ">Percent off Product B</td>

          <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e84 ">Product B</td>

          <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e90 ">Percentage Discount</td>

          <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e96 ">Category A </td>

          <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e103 ">Minimum Quantity X </td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e109 ">Buy 5 products from the Imports category to receive 10% off an Alpine
            Professionals coffee machine. </td>

        </tr>
        <tr class="">
          <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e78 ">Fixed amount off a line item of Product B</td>

          <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e84 ">Product B</td>

          <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e90 ">Fixed Amount off Line Item Total</td>

          <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e96 ">Category A </td>

          <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e103 ">Minimum Quantity X </td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e109 ">Buy 5 products from the Imports category to receive $10 off your purchase of
            Alpine Professionals coffee machines. </td>

        </tr>
        <tr class="">
          <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e78 ">Fixed amount off each unit of Product B</td>

          <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e84 ">Product B</td>

          <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e90 ">Fixed Amount off Unit Price</td>

          <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e96 ">Category A </td>

          <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e103 ">Minimum Quantity X </td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e109 ">Buy 5 products from the Imports category to receive $10 off each Alpine
            Professionals coffee machine. </td>

        </tr>
        <tr class="">
          <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e78 ">Fixed price for Product B</td>

          <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e84 ">Product B</td>

          <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e90 ">Fixed Price</td>

          <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e96 ">Category A </td>

          <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e103 ">Minimum Quantity X </td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e109 ">Buy 5 products from the Imports category to receive an Alpine Professionals
            coffee machine for $30. </td>

        </tr>
        <tr class="">
          <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e78 ">Fixed price for a set of Product B </td>

          <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e84 ">Product B</td>

          <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e90 ">Total Fixed Price (Quantity limit required)</td>

          <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e96 ">Category A </td>

          <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e103 ">Minimum Quantity X </td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e109 ">Buy 5 products from the Imports category to receive two Alpine Professionals
            coffee machines for $50. </td>

        </tr>
        <tr class="">
          <td data-label="Customer Buys" class="slds-cell-wrap" rowspan="5" style="text-align:center;vertical-align:top;" headers="d64780e72 ">X worth of products from Category A</td>

          <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e78 ">Percent off Product B</td>

          <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e84 ">Product B</td>

          <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e90 ">Percentage Discount</td>

          <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e96 ">Category A </td>

          <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e103 ">Minimum Amount X </td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e109 ">Buy $50 worth of products from the Imports category to receive 10% off an Alpine
            Professionals coffee machine. </td>

        </tr>
        <tr class="">
          <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e78 ">Fixed amount off a line item of Product B</td>

          <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e84 ">Product B</td>

          <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e90 ">Fixed Amount off Line Item Total</td>

          <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e96 ">Category A </td>

          <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e103 ">Minimum Amount X </td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e109 ">Buy $50 worth of products from the Imports category to receive $10 off your total
            purchase of Alpine Professionals coffee machines. </td>

        </tr>
        <tr class="">
          <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e78 ">Fixed amount off each unit of Product B</td>

          <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e84 ">Product B</td>

          <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e90 ">Fixed Amount off Unit</td>

          <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e96 ">Category A </td>

          <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e103 ">Minimum Amount X </td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e109 ">Buy $50 worth of products from the Imports category to receive $10 off each
            Alpine Professionals coffee machine. </td>

        </tr>
        <tr class="">
          <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e78 ">Fixed price for Product B</td>

          <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e84 ">Product B</td>

          <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e90 ">Fixed Price</td>

          <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e96 ">Category A </td>

          <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e103 ">Minimum Amount X </td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e109 ">Buy $50 worth of products from the Imports category to receive an Alpine
            Professionals coffee machine for $30. </td>

        </tr>
        <tr class="">
          <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e78 ">Fixed price for a set of Product B </td>

          <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e84 ">Product B</td>

          <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e90 ">Total Fixed Price (Quantity limit required)</td>

          <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e96 ">Category A </td>

          <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e103 ">Minimum Amount X </td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d64780e109 ">Buy $50 worth of products from the Imports category to receive two Alpine
            Professionals coffee machines for $50. </td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Commerce Promotions](https://help.salesforce.com/s/articleView?id=commerce.comm_promotions_create_manage.htm&release=264.0.0&type=5 "Enhance your B2B store by adding customized promotions. Create segments, discounts, qualifiers, and coupons for the right customers to receive the right deals. Highlight promotions for eligible customers on store pages and during checkout to boost engagement and sales.")