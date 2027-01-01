---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ac3fc3e17602f6b5fbc288aec5d4df443b5dfc03d1e154258bde9341a38914ec
title: Promotions Dashboard Metric Definitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_reports_dashboards_metric_definitions_promotions.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_reports_dashboards_metric_definitions_promotions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d32b8ec9b5c9f4349980427fa29e60ca50b0218c5e8dec10ce111812a31e1ba
description: Use the B2C Commerce Reports & Dashboards Promotions Dashboard to evaluate promotion performance or individual promotion results. The Promotions Dashboard shows you reports on the Most Used Promotions, Total Promotion Discount, Promotion Combination, the Average Order Discount, Used by Promotion Class and Revenue Impact by Promotion Discount.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Promotions Dashboard Metric Definitions

Use the B2C Commerce Reports & Dashboards Promotions Dashboard to evaluate promotion performance or individual promotion results. The Promotions Dashboard shows you reports on the Most Used Promotions, Total Promotion Discount, Promotion Combination, the Average Order Discount, Used by Promotion Class and Revenue Impact by Promotion Discount.

## Business Metrics

Each Section of the promotions dashboard tracks a mix of business metrics and displays them as dashboard attributes.

This table describes the metrics for the Promotions dashboard.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:21.50537634408602%">
          <col style="width:78.49462365591397%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d175511e47">Metric</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d175511e50">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e47 ">Uses</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e50 ">
              <p>The number of times a promotion applies a discount to orders.
              </p>
              <p>If a promotion allows for more than one application in an
                order, The reported uses can include multiple applications of
                that promotion in a single order.</p>
              <p style="margin-bottom:0;">For example, a product
                class promotion counts for two uses in a single order when the
                order contains two different products that both qualify for the
                promotion. If the two products are the same SKU, and they appear
                as a single line item in the order, the promotion is only
                applied once, to the line item, and is reported as one
                use.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e47 ">Discount</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e50 ">The amount of discount applied by the promotion.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e47 ">Total Promotion Discount</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e50 ">
              <p style="margin-bottom:0;">The sum of all discounts applied to all orders. Applied discounts
                include automated product, order, and shipping discounts, and
                manual price adjustments. For example, a discount offered by a
                customer service agent.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e47 ">Average Total Promotion Discount</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e50 ">Shown as a daily average. The average of all discounts applied to
              orders created in the selected time period. For example, the daily
              average for the past seven days is calculated as: Total Promotion
              Discount / 7</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e47 ">Promotion Combination Frequency</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e50 ">The percentage of all orders to which the same two promotions are
              applied.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e47 ">Average Order Discount</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e50 ">
              <p>The average discount applied to orders.</p>
              <p style="margin-bottom:0;">For
                example,</p>
              <p style="margin-bottom:0;">Discount applied to all orders / Number of
                orders</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e47 ">Most Used Coupons</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e50 ">
              <p>The number of times a coupon combines with a promotion as the
                promotion qualifier, and applies to an order.</p>
              <div>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> The metric reports on promotion uses when the coupon was
                      the qualifier and not coupon redemptions.</div>
                  </div>
                </div>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e47 ">Revenue Impact</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e50 ">
              <p>The value of goods and services discounted by the promotion. </p>
              <ul>
                <li>Product Class Promotions <p>Revenue for product class
                    promotions is calculated using the value of the goods
                    and services the promotion applies to.</p>
                </li>

                <li>Order Class Promotions <p>Revenue for order class
                    promotions is calculated using the total gross
                    merchandise value of all the products in the orders
                    discounted by the promotion, minus the discount
                    applied.</p>
                </li>

                <li>Shipping Class Promotions <p>Revenue for shipping class
                    promotions is calculated using the total gross
                    merchandise value of all the products in the orders that
                    received the shipping promotion.</p>
                </li>

              </ul>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> When multiple promotions apply to an order, the gross
                    merchandise value of the affected products is prorated uniformly
                    between those promotions, ensuring the same revenue isn’t
                    attributed to more than one promotion. When calculating the
                    gross merchandise value of the affected products, any product
                    promotion discounts are removed first, then any order discounts
                    are applied to each product line item proportional to its
                    revenue. Shipping discounts aren’t applied to the product gross
                    merchandise value.</div>
                </div>
              </div>
            </td>

          </tr>
        </tbody>
      </table>

## Promotions Detail

This table describes the supporting metrics for the Promotion Detail dashboard.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:21.50537634408602%">
          <col style="width:78.49462365591397%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d175511e192">Metric</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d175511e195">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e192 ">Uses</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e195 ">
              <p>The number of times a promotion applies a discount to orders. </p>
              <p>If a promotion allows for more than one application in an order,
                The reported uses can include multiple applications of that
                promotion in a single order.</p>
              <p style="margin-bottom:0;">For example, a product class promotion counts for two uses in a
                single order when the order contains two different products that
                both qualify for the promotion. If the two products are the same
                SKU, and they appear as a single line item in the order, the
                promotion is only applied once, to the line item, and the system
                reports it as one use.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e192 ">Number of Orders</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e195 ">
              <p style="margin-bottom:0;">The number of orders that received a discount from the
                promotion.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e192 ">Number of Units</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e195 ">
              <p>The number of product or service units discounted by the
                promotion. The number of units for Product class promotions is
                the sum of the units to which the promotion applies. The number
                of Order and shipping class promotions is the sum of units in
                the order to which the promotion applies.</p>
              <div>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> If the order contains two or more units of the same SKU
                      listed as one line item, the system attributes all the units
                      to the product promotion even if only one was discounted.
                      For example, a buy one get one (BOGO) promotion</div>
                  </div>
                </div>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e192 ">Average Unit Revenue</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e195 ">The average revenue generated per unit. Calculated as: Revenue
              Impact / Number of Units</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e192 ">Average Unit Discount</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e195 ">The average unit discount applied by the promotion. Calculated
              as: Total Promotion Discount / Number of Units</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e192 ">Total Promotion Discount</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e195 ">The sum of all the promotion discounts applied to orders.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e192 ">Average Promotion Discount</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e195 ">The average daily discount applied by the promotion to orders.
              Calculated as: Total Promotion Discount / Number of Days in Selected
              Time Period</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e192 ">Top Products Using the Promotion</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e195 ">
              <p>The products and services the promotion most often applies to. </p>
              <ul>
                <li>Product Class Promotions<p>Reports the products and services
                    the promotion most often applies to.</p>
                </li>

                <li>Order Class Promotions<p>Reports the products and services
                    most often included in orders to which the promotion
                    applies. Revenue and discount for each product include
                    that product's share of the order discount, in
                    proportion to the line's merchandise value after product
                    discounts.</p>
                </li>

                <li>Shipping Class Promotions<p>Reports the products and
                    services most often included in orders to which the
                    promotion applies. Discount for each product includes
                    that product's share of the shipping discount, in
                    proportion to the line's merchandise value after product
                    discounts. Revenue for each product doesn't include the
                    shipping discount.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e192 ">Co-Promotion Frequency</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e195 ">The percentage of orders where the promotion applied and the
              second (listed) promotion also applied.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e192 ">Revenue Impact</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e195 ">
              <p>The value of goods and services discounted by the promotion. </p>
              <ul>
                <li>Product Class Promotions <p>Revenue for product class
                    promotions is calculated using the value of the goods
                    and services the promotion applies to.</p>
                </li>

                <li>Order Class Promotions <p>Revenue for order class
                    promotions is calculated using the total gross
                    merchandise value of all the products in the orders
                    discounted by the promotion, minus the discount
                    applied.</p>
                </li>

                <li>Shipping Class Promotions <p>Revenue for shipping class
                    promotions is calculated using the total gross
                    merchandise value of all the products in the orders that
                    received the shipping promotion.</p>
                </li>

              </ul>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> When multiple promotions apply to an order, the gross
                    merchandise value of the affected products is prorated uniformly
                    between those promotions, ensuring the same revenue isn’t
                    attributed to more than one promotion. When calculating the
                    gross merchandise value of the affected products, any product
                    promotion discounts are removed first, then any order discounts
                    are applied to each product line item proportional to its
                    revenue. Shipping discounts aren’t applied to the product gross
                    merchandise value.</div>
                </div>
              </div>
            </td>

          </tr>
        </tbody>
      </table>

## Source Code

Thisn’t table describes the metrics for the Promotions Source Code dashboard.

 
| Metric | Description |
| --- | --- |
| Activations | The number of times the source code group activated. A source code group activates when the site is accessed using a source code from that group. |
| Orders | The number of orders created with this source code group. |
| Merchandise Total | The merchandise value from orders created with this source code group. |
| Average Merchandise Total per Usage | The average merchandise value per source code activation. Calculated as: Merchandise Total / Activations. |
| Average Merchandise Total per Order | The average merchandise value per source code order. Calculated as: Merchandise Total / Orders. |
| Items Per Order | The average number of items per source code order. |
| Order Conversion | The conversion rate of the source code group. Calculated as: Orders / Activations. |
| Active Source Code | A source code enabled and scheduled at the time of the activation. For example, live source code activates. |
| Inactive Source Code | A source code that was disabled or not scheduled at the time of the activation. For example inactive source code is activated. |
| Invalid Source Code | A source code that was referenced in the source code parameter of the URL, but doesn’t exisn’tt in Business Manager. |

## Conversions

This table describes the promotion summary metrics for the Promotions Conversions dashboard.

 
| Metric | Description |
| --- | --- |
| Visits | Visits with at least one promotion of specified promotion class applied. |
| Orders | An order with more than one class of promotion applied is tracked under each applicable class. An order with more than one promotion of a single class applied is still tracked as one order under the applicable class. |
| Order Conv | Number of Orders / Number of Visits |
| Merch Total | Total value of merchandise (excluding tax and shipping) of all orders to which the promotion class applies. |
| Avg Merch Total per Order | Merchandise Total / Number of Orders |
| Avg Merch Total Per Visit | Merchandise Total / Number of Visits |
| Items per Order | Average number of items across all orders where the promotion class applied. |
| Promo Merch Total | Promotional Merchandise Total: Total value of merchandise (excluding tax and shipping) discounted by all promotions by promotion class. The value of any merchandise discounted by promotions from more than one class is tracked under each applicable class. |
| Avg Promo Merch per Order | Promotional Merchandise Total / Number of Orders |
| Avg Merch per Visit | Promotional Merchandise Total / Number of Visits |
| Shipping Total | Total value of shipping from all orders where the promotion class applied. |
| Discount Total | Total discount value applied to orders by promotion class. |
| Avg Disc per Order | Discount Total / Number of Orders |
| Avg Disc per Visit | Discount Total / Number of Visits |
| Avg Promo Items per Order | Average number of items discounted by promotion class. |

This table describes the promotion details metrics for the Promotions Conversions dashboard.

 
| Metric Label | Description |
| --- | --- |
| Campaign ID | The campaign ID |
| Site | The site selected in the dashboard filters. |
| Promotion ID | The promotion ID |
| Visits | A promotion visit is tracked when the promotional discount is activated and is dependent on the setup of the promotion and its qualifiers. |
| Orders | Total number of orders placed with the promotion and campaign. The system tracks a single order with multiple promotions against each applicable promotion. |
| Order Conv | Number of Orders / Number of Visits |
| Merch Total | Total value of merchandise excluding tax and shipping of all orders placed with the promotion and campaign. Hover over # Orders definition for details. |
| Avg Merch Total per Order | Merchandise Total / Total Orders |
| Items per Order | Average number of items across all orders placed with the promotion and campaign. |
| Promo Merch Total | Promotional Merchandise Total: Total value of merchandise (excluding tax) discounted by the promotion and campaign. The value of any merchandise discounted by more than one promotion is tracked on each promotion. |
| Discount Total | Total discount value applied to orders by the promotion and campaign. |

## Promotion Dashoard and CSV File Metrics

These tables show the relationship between the Promotion dashboard report metrics and the date points listed their corresponding CSV file downloads.

**Most Used Promotions and most\_used\_promotions\_by\_date <date>.csv**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:40%">
          <col style="width:60%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d175511e803">Report Metric</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d175511e806">CSV Data Point</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e803 ">Promotion ID</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e806 ">npromotionId</td>

          </tr>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e803 ">Class</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e806 ">promotionClass</td>

          </tr>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e803 ">Uses</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e806 ">uses</td>

          </tr>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e803 ">Discount</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e806 ">
              <p>std_totalDiscount–when filtered by
                realm.</p>
              <p style="margin-bottom:0;">ste_totalDiscount–when filtered by sites.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e803 ">Device</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e806 ">deviceType–when the user selects By Device Type from the
              dropdown.</td>

          </tr>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e803 ">Customer</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e806 ">registerd–Registration–when the user selects By Customer
              Registration from the dropdown.</td>

          </tr>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e803 ">Customer</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e806 ">firstTimeBuyer–when the user selects By Customer from the
              dropdown.</td>

          </tr>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e803 ">Channel</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e806 ">channel–when the user selects By Channel from the
              dropdown.</td>

          </tr>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e803 ">&nbsp;</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e806 ">site–when the user selects By Site from the dropdown.</td>

          </tr>
        </tbody>
      </table>

**Total Promotion Discount and total\_promotion\_discount.csv**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:40%">
          <col style="width:60%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d175511e917">Report Metric</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d175511e920">CSV Data Point</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e917 ">Total Promotion Discount</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e920 ">
              <p>std_totalDiscount–when filtered by
                realm.</p>
              <p style="margin-bottom:0;">ste_totalDiscount–when filitered by site.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e917 ">
              <p>Total
              </p>
              <p>Order</p>
              <p>Product</p>
              <p>Shipping</p>
              <p style="margin-bottom:0;">Unknown</p>
            </td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e920 ">promotionClass</td>

          </tr>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e917 ">Average Discount</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e920 ">
              <p>std_averageOrderDiscount–when filtered by
                realm.</p>
              <p style="margin-bottom:0;">ste_averageOrderDiscount–when filtered by
                site.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e917 ">Total Discount</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e920 ">
              <p>std_totalDiscount–when filtered by
                realm.</p>
              <p style="margin-bottom:0;">ste_totalDiscount–when filtered by site.</p>
            </td>

          </tr>
        </tbody>
      </table>

**Most Used Coupons and most\_used\_coupons.csv**

 
| Report Metric | CSV Data Point |
| --- | --- |
| Coupon ID | couponId |
| Promotion ID | promotionId |
| Uses | uses |

**Promotion Combination and combination\_frequency.csv**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:40%">
          <col style="width:60%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d175511e1053">Report Metric</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d175511e1056">CSV Data Point</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1053 ">Promotion ID</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1056 ">
              <p>promotionOneName</p>
              <p style="margin-bottom:0;">promotionTwoName</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1053 ">Class</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1056 ">
              <p>promotionOneClass</p>
              <p style="margin-bottom:0;">promotionTwoClass</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1053 ">Frequency</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1056 ">combinationFrequencyRatio</td>

          </tr>
        </tbody>
      </table>

**Average Order Discount and total\_promotion\_discount.csv**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:40%">
          <col style="width:60%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d175511e1114">Report Metric</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d175511e1117">CSV Data Point</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1114 ">Average Order Discount</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1117 ">
              <p>ste_averageOrderDiscount-when filtered by
                realm.</p>
              <p style="margin-bottom:0;">ste_averageOrderDiscount-when filtered by
                site.</p>
            </td>

          </tr>
        </tbody>
      </table>

**Used by Promotion Class and uses\_by\_promotion\_class.csv**

 
| Report Metric | CSV Data Point |
| --- | --- |
| Order | usesRatio |
| Product | UsesRatio |
| Shipping | UsesRatio |

**Revenue Impact By Promotion Discount and revenue\_impact\_by\_discount.csv**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:40%">
          <col style="width:60%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d175511e1210">Report Metric</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d175511e1213">CSV Data Point</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1210 ">Promotion</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1213 ">npromotionId</td>

          </tr>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1210 ">Class</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1213 ">PromotionClass</td>

          </tr>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1210 ">Revenue</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1213 ">
              <p>std_revenue–when filtered by realm.</p>
              <p style="margin-bottom:0;">ste_revenue–when filtered
                by site.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1210 ">Discount</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1213 ">
              <p>std_totalDiscount–when filtered by
                realm.</p>
              <p style="margin-bottom:0;">ste_totalDiscount–when filtered by site.</p>
            </td>

          </tr>
        </tbody>
      </table>

**Promotions Details**

**Total Promotions Discount and promotions-promotion-most-purchased-products.csv**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:40%">
          <col style="width:60%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d175511e1284">Report Metric</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d175511e1287">CSV Data Point</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1284 ">Total Promotion Discount</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1287 ">
              <p>std_totalDiscount–when filtered by
                realm.</p>
              <p style="margin-bottom:0;">ste_totalDiscount–when filtered by site.</p>
            </td>

          </tr>
        </tbody>
      </table>

**Co-Promotion Frequency and promotions-promotion-co-use-confindence.csv**

 
| Report Metric | CSV Data Point |
| --- | --- |
| ID | promotionTwoId |
| Class | promtionTwoClass |
| Frequency | confidenceRatio |

**Revenue Impact and CVS promotions-promotion-most-purchased-products.csv**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:40%">
          <col style="width:60%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d175511e1380">Report Metric</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d175511e1383">CSV Data Point</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1380 ">Total Revenue</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1383 ">
              <p>std_totalRevenue-when filterd by realm.</p>
              <p style="margin-bottom:0;">ste_totalRevenue–when
                filtered by site.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1380 ">Average Revenue</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1383 ">
              <p>std_avgUnitRevenue–when filtered by
                realm.</p>
              <p style="margin-bottom:0;">ste_avgUnitRevenue–when filtered by site.</p>
            </td>

          </tr>
        </tbody>
      </table>

**Top Products Using the Promotion and promotions-promotion-most-purchased-products.csv**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:40%">
          <col style="width:60%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d175511e1432">Report Metric</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d175511e1435">CSV Data Point</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1432 ">Id</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1435 ">nproductID</td>

          </tr>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1432 ">Name</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1435 ">ProductDisplayName</td>

          </tr>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1432 ">Units</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1435 ">unitsPurcahsed</td>

          </tr>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1432 ">Revenue</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1435 ">
              <p>std_revenue–when filtered by realm.</p>
              <p style="margin-bottom:0;">ste_revenue–when filtered
                by site.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1432 ">Discount</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1435 ">
              <p>std_discount–when filtered by realm.</p>
              <p style="margin-bottom:0;">ste_discount–when filtered
                by site.</p>
            </td>

          </tr>
        </tbody>
      </table>

**Average Promotion Discount and promotions-promotion-most-purchased-products.csv**

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Average Promotions Discount and Top Products Using the Promotion generate CSV files with the same name. However, these two files contain different data sets and are not identical.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:40%">
          <col style="width:60%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d175511e1514">Report Metric</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d175511e1517">CSV Data Point</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1514 ">Average Promotion Discount</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1517 ">
              <p>std_averageUnitDiscount–when filtered by
                realm.</p>
              <p style="margin-bottom:0;">ste_averageUnitDiscount–when filtered by
                site.</p>
            </td>

          </tr>
        </tbody>
      </table>

**Promotions Source Code Dashboard**

**Source Code Activations and source-code\_groups.csv**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:40%">
          <col style="width:60%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d175511e1559">Report Metric</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d175511e1562">CSV Data Point</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1559 ">Active Source Codes</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1562 ">
              <p>status</p>
              <p>activations</p>
              <p>std_revenue–when filtered by
                realm</p>
              <p style="margin-bottom:0;">ste_revenue–when filtered by site</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1559 ">Inactive Source Codes</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1562 ">
              <p>status</p>
              <p>orders</p>
              <p>std_revenue–when filtered by
                realm</p>
              <p style="margin-bottom:0;">ste_revenue–when filtered by site</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1559 ">Invalid Source Codes</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1562 ">
              <p>activations</p>
              <p>std_revenue–when filtered by
                realm</p>
              <p style="margin-bottom:0;">ste_revenue–when filtered by site</p>
            </td>

          </tr>
        </tbody>
      </table>

**Source Code Orders and source-code\_groups.csv**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:40%">
          <col style="width:60%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d175511e1631">Report Metric</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d175511e1634">CSV Data Point</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1631 ">Active Source Codes</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1634 ">
              <p>status</p>
              <p>activations</p>
              <p>std_revenue–when filtered by
                realm</p>
              <p style="margin-bottom:0;">ste_revenue–when filtered by site</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1631 ">Inactive Source Codes</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1634 ">
              <p>status</p>
              <p>orders</p>
              <p>std_revenue–when filtered by
                realm</p>
              <p style="margin-bottom:0;">ste_revenue–when filtered by site</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1631 ">Invalid Source Codes</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1634 ">
              <p>activations</p>
              <p>std_revenue–when filtered by
                realm</p>
              <p style="margin-bottom:0;">ste_revenue–when filtered by site</p>
            </td>

          </tr>
        </tbody>
      </table>

**Source Code Order Conversion Results and source-code\_groups.csv**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:40%">
          <col style="width:60%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d175511e1703">Report Metric</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d175511e1706">CSV Data Point</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1703 ">Active Source Codes</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1706 ">
              <p>status</p>
              <p>activations</p>
              <p>std_revenue–when filtered by
                realm</p>
              <p style="margin-bottom:0;">ste_revenue–when filtered by site</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1703 ">Inactive Source Codes</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1706 ">
              <p>status</p>
              <p>orders</p>
              <p>std_revenue–when filtered by
                realm</p>
              <p style="margin-bottom:0;">ste_revenue–when filtered by site</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1703 ">Invalid Source Codes</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1706 ">
              <p>activations</p>
              <p>std_revenue–when filtered by
                realm</p>
              <p style="margin-bottom:0;">ste_revenue–when filtered by site</p>
            </td>

          </tr>
        </tbody>
      </table>

**Conversion of Source Codes–Activ, Inactive, Invalid, and source-code\_groups**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:40%">
          <col style="width:60%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d175511e1776">Report Metric</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d175511e1779">CSV Data Point</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1776 ">Group</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1779 ">group</td>

          </tr>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1776 ">Site</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1779 ">site</td>

          </tr>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1776 ">Orders</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1779 ">orders</td>

          </tr>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1776 ">Merchandise Total</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1779 ">
              <p>std_revenue–when filtered by realm.</p>
              <p style="margin-bottom:0;">ste_revenue–when filtered
                by site.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1776 ">Average Merchandise Per Usage</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1779 ">
              <p>activations</p>
              <p>std_revenue–when filtered by
                realm.</p>
              <p style="margin-bottom:0;">ste_revenue–when filtered by site.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1776 ">Average Merchandise Total Per Order</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1779 ">
              <p>orders</p>
              <p>std_revenue–when filtered by
                realm.</p>
              <p style="margin-bottom:0;">ste_revenue–when filtered by site.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1776 ">Items Per Order</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1779 ">
              <p>orders</p>
              <p style="margin-bottom:0;">units</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1776 ">Order Conversion</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1779 ">
              <p>activations</p>
              <p style="margin-bottom:0;">orders</p>
            </td>

          </tr>
        </tbody>
      </table>

**Promotion Conversion Dashboard**

**Conversion Rate and promotions-conversion-by.csv**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:40%">
          <col style="width:60%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d175511e1896">Report Metric</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d175511e1899">CSV Data Point</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1896 ">Conversion Rate</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1899 ">
              <p>date</p>
              <p>promotion_type</p>
              <p style="margin-bottom:0;">promotion_conversion_rate</p>
            </td>

          </tr>
        </tbody>
      </table>

**Conversion Summary and promotion-conversion-summary.csv**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:40%">
          <col style="width:60%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d175511e1939">Report Metric</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d175511e1942">CSV Data Point</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1939 ">Visits</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1942 ">visits</td>

          </tr>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1939 ">Orders</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1942 ">orders</td>

          </tr>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1939 ">Order Conversion</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1942 ">
              <p>orders</p>
              <p style="margin-bottom:0;">visits</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1939 ">Merchandise Total</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1942 ">
              <p>std_merch_total–when filtered for realm.</p>
              <p style="margin-bottom:0;">ste_merch_total–when
                filtered for site.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1939 ">Average Merchandise Total Per Order</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1942 ">
              <p>order</p>
              <p>std_merch_total–when filtered for
                realm.</p>
              <p style="margin-bottom:0;">ste_merch_total–when filtered for site.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1939 ">Average Merchandise Total Per Visit</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1942 ">
              <p>visits</p>
              <p>std_merch_total–when filtered for
                realm.</p>
              <p style="margin-bottom:0;">ste_merch_total–when filtered for site.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1939 ">Items Per Order</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1942 ">
              <p>orders</p>
              <p style="margin-bottom:0;">units</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1939 ">Promo Merchandise Total</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1942 ">
              <p>std_promo_impacted_merchandise_value–when filtered by
                realm.</p>
              <p style="margin-bottom:0;">ste_promo_impacted_merchandise_value–when filtered by
                site.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1939 ">Average Promo Merchandise Per Order</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1942 ">
              <p>order</p>
              <p>std_merch_total–when filtered for
                realm.</p>
              <p style="margin-bottom:0;">ste_merch_total–when filtered for site.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1939 ">Average Promo Merchandise Per Visit</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1942 ">
              <p>visit</p>
              <p>std_merch_total–when filtered for
                realm.</p>
              <p style="margin-bottom:0;">ste_merch_total–when filtered for site.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1939 ">Shipping Total</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1942 ">
              <p>std_total_shipping–when filtered for
                realm.</p>
              <p style="margin-bottom:0;">ste_total_shipping–when filtered for site.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1939 ">Discount Total</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1942 ">
              <p>std_total_discount–when filtered for
                realm.</p>
              <p style="margin-bottom:0;">ste_total_dicsount–when filtered for site.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1939 ">Average Discount Per Order</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1942 ">
              <p>Orders</p>
              <p>std_total_discount–when filtered for
                realm.</p>
              <p style="margin-bottom:0;">ste_total_discount–when filtered for
                site.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1939 ">Average Discount Per Visit</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1942 ">
              <p>visits</p>
              <p>std_total discount–when filtered by
                realm.</p>
              <p style="margin-bottom:0;">ste_total_discount–when filtered by
                site.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1939 ">Average Promotion Items Per Order</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e1942 ">
              <p>orders</p>
              <p style="margin-bottom:0;">promo_impacted_units</p>
            </td>

          </tr>
        </tbody>
      </table>

**Conversion Details-Orders, Product, Shipping, Unknown, and promotion-conversion-by-promotion.csv**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:40%">
          <col style="width:60%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d175511e2143">Report Metric</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d175511e2146">CSV Data Point</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e2143 ">Campaign ID</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e2146 ">campaign_Id</td>

          </tr>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e2143 ">Site</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e2146 ">site</td>

          </tr>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e2143 ">Promotion ID</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e2146 ">promotion_Id</td>

          </tr>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e2143 ">Visits</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e2146 ">visits_with_promotion_count</td>

          </tr>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e2143 ">Orders</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e2146 ">orders_with_promotin_count</td>

          </tr>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e2143 ">Order Conversion</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e2146 ">
              <p>visits_with_promotion_count</p>
              <p style="margin-bottom:0;">orders_with_promotion_count</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e2143 ">Merchandise Total</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e2146 ">
              <p>std_order_net–when filter for realm.</p>
              <p style="margin-bottom:0;">ste_order_netz-when
                filtered for site.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e2143 ">Average Merchandise Total Per Order</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e2146 ">
              <p>Orders</p>
              <p>std_order_net–when filtered for
                realm.</p>
              <p style="margin-bottom:0;">ste_order_net–when filtered for site.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e2143 ">Items Per Order</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e2146 ">units_per_order</td>

          </tr>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e2143 ">Promo Merchandise Total</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e2146 ">
              <p>std_revenue–when filtered for realm</p>
              <p style="margin-bottom:0;">ste_revenue–when filtered
                for site.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Report Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e2143 ">Discount Total</td>

            <td data-label="CSV Data Point" class="slds-cell-wrap" style="vertical-align:top;" headers="d175511e2146 ">
              <p>std_discount–when filtered for realm.</p>
              <p style="margin-bottom:0;">ste_discount–when
                filtered for site.</p>
            </td>

          </tr>
        </tbody>
      </table>