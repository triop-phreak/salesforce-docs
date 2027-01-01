---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ac9d5ae9e6cf383c7e70d2cdf9401032d703744e1c1d5788c7f278b6fe48d41
title: Order-Level Promotion Examples
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_promotions_examples_order.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_promotions_examples_order.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc0bb6dbcd94969084d0a9bc10d4756f85284cfa9d84f26054e10b4cba2de567
description: To create different types of promotions for a customer’s total order, use these discount and qualifier settings. You don’t need to specify a discount target for an order-level promotion.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Order-Level Promotion Examples

To create different types of promotions for a customer’s total order, use these discount and qualifier settings. You don’t need to specify a discount target for an order-level promotion.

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
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d67104e74">
              <strong class="uicontrol">Customer Buys</strong>
            </th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d67104e80">
              <strong class="uicontrol">Customer Receives</strong>
            </th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d67104e86">
              <strong class="uicontrol">Discount Target</strong>
            </th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d67104e92">
              <strong class="uicontrol">Discount Adjustment Type</strong>
            </th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d67104e98">
              <strong class="uicontrol">Qualifier</strong>
            </th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d67104e105">
              <strong class="uicontrol">Qualifier Rule</strong>
            </th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d67104e111">
              <strong class="uicontrol">Example</strong>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Customer Buys" class="slds-cell-wrap" rowspan="2" style="text-align:center;vertical-align:top;" headers="d67104e74 ">Anything</td>

            <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e80 ">Percent off entire transaction</td>

            <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e86 ">—</td>

            <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e92 ">Percentage Discount</td>

            <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e98 ">—</td>

            <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e105 ">—</td>

            <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e111 ">Receive 10% off the order.</td>

          </tr>
          <tr class="">
            <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e80 ">Currency amount off entire transaction</td>

            <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e86 ">—</td>

            <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e92 ">Fixed Amount Off Transaction</td>

            <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e98 ">—</td>

            <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e105 ">—</td>

            <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e111 ">Receive $10 off the order.</td>

          </tr>
          <tr class="">
            <td data-label="Customer Buys" class="slds-cell-wrap" rowspan="2" style="text-align:center;vertical-align:top;" headers="d67104e74 ">X worth of any product</td>

            <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e80 ">Percent off entire transaction</td>

            <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e86 ">—</td>

            <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e92 ">Percentage Discount</td>

            <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e98 ">—</td>

            <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e105 ">Minimum Amount X</td>

            <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e111 ">Spend $50 to receive 10% off the order</td>

          </tr>
          <tr class="">
            <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e80 ">Currency amount off entire transaction</td>

            <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e86 ">—</td>

            <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e92 ">Fixed Amount Off Transaction</td>

            <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e98 ">—</td>

            <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e105 ">Minimum Amount X</td>

            <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e111 ">Spend $50 to receive $10 off the order.</td>

          </tr>
          <tr class="">
            <td data-label="Customer Buys" class="slds-cell-wrap" rowspan="2" style="text-align:center;vertical-align:top;" headers="d67104e74 ">X units of Product A</td>

            <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e80 ">Percent off entire transaction</td>

            <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e86 ">—</td>

            <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e92 ">Percentage Discount</td>

            <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e98 ">Product A</td>

            <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e105 ">Minimum Quantity X</td>

            <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e111 ">Buy 5 bags of Alpine Medium Roast coffee beans to receive 10% off the
              order.</td>

          </tr>
          <tr class="">
            <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e80 ">Currency amount off entire transaction</td>

            <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e86 ">—</td>

            <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e92 ">Fixed Amount Off Transaction</td>

            <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e98 ">Product A</td>

            <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e105 ">Minimum Quantity X</td>

            <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e111 ">Buy 5 bags of Alpine Medium Roast coffee beans to receive $10 off the
              order.</td>

          </tr>
          <tr class="">
            <td data-label="Customer Buys" class="slds-cell-wrap" rowspan="2" style="text-align:center;vertical-align:top;" headers="d67104e74 ">X worth of Product A</td>

            <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e80 ">Percent off entire transaction</td>

            <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e86 ">—</td>

            <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e92 ">Percentage Discount</td>

            <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e98 ">Product A</td>

            <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e105 ">Minimum Amount X</td>

            <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e111 ">Buy $50 of Alpine Medium Roast coffee beans to receive 10% off the
              order.</td>

          </tr>
          <tr class="">
            <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e80 ">Currency amount off entire transaction</td>

            <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e86 ">—</td>

            <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e92 ">Fixed Amount Off Transaction</td>

            <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e98 ">Product A</td>

            <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e105 ">Minimum Amount X</td>

            <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e111 ">Buy $50 of Alpine Medium Roast coffee beans to receive $10 off the
              order.</td>

          </tr>
          <tr class="">
            <td data-label="Customer Buys" class="slds-cell-wrap" rowspan="2" style="text-align:center;vertical-align:top;" headers="d67104e74 ">X products from Category A</td>

            <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e80 ">Percent off entire transaction</td>

            <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e86 ">—</td>

            <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e92 ">Percentage Discount</td>

            <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e98 ">Category A</td>

            <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e105 ">Minimum Quantity X</td>

            <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e111 ">Buy 5 products from the Imports category to receive 10% off the order.</td>

          </tr>
          <tr class="">
            <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e80 ">Currency amount off entire transaction</td>

            <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e86 ">—</td>

            <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e92 ">Fixed Amount Off Transaction</td>

            <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e98 ">Category A</td>

            <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e105 ">Minimum Quantity X</td>

            <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e111 ">Buy 5 products from the Imports category to receive $10 off the order.</td>

          </tr>
          <tr class="">
            <td data-label="Customer Buys" class="slds-cell-wrap" rowspan="2" style="text-align:center;vertical-align:top;" headers="d67104e74 ">X worth of products from Category A</td>

            <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e80 ">Percent off entire transaction</td>

            <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e86 ">—</td>

            <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e92 ">Percentage Discount</td>

            <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e98 ">Category A</td>

            <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e105 ">Minimum Amount X</td>

            <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e111 ">Buy $50 of products from the Imports category to receive 10% off the
              order.</td>

          </tr>
          <tr class="">
            <td data-label="Customer Receives" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e80 ">Currency amount off entire transaction</td>

            <td data-label="Discount Target" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e86 ">—</td>

            <td data-label="Discount Adjustment Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e92 ">Fixed Amount Off Transaction</td>

            <td data-label="Qualifier" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e98 ">Category A</td>

            <td data-label="Qualifier Rule" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e105 ">Minimum Amount X</td>

            <td data-label="Example" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d67104e111 ">Buy $50 of products from the Imports category to receive $10 off the
              order.</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Commerce Promotions](https://help.salesforce.com/s/articleView?id=commerce.comm_promotions_create_manage.htm&release=264.0.0&type=5 "Enhance your B2B store by adding customized promotions. Create segments, discounts, qualifiers, and coupons for the right customers to receive the right deals. Highlight promotions for eligible customers on store pages and during checkout to boost engagement and sales.")