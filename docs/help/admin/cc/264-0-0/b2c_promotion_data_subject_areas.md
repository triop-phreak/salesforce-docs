---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6283a8e22cf17ce912d9f73ecf26151413daeb0008ccde5a7c7708d43e915bec
title: Promotion Data Subject Areas
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_promotion_data_subject_areas.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_promotion_data_subject_areas.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 569b5d631089da85b0bd0de62d16328efba8db4514aac06b5b33ff51f6f43c8f
description: Promotion Insights—Evaluate the performance of your B2C Commerce promotions. For example, identify your top-three promotions by customer registration type, look for correlations with promotion classes and source codes, or visualize the link between promotion class and revenue.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Promotion Data Subject Areas

Promotion Insights—Evaluate the performance of your B2C Commerce promotions. For example, identify your top-three promotions by customer registration type, look for correlations with promotion classes and source codes, or visualize the link between promotion class and revenue.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:22.22222222222222%">
          <col style="width:77.77777777777779%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d100730e38">Attribute (Dimension)</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d100730e41">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute (Dimension)" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e38 ">Order Placed Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e41 ">Calendar date when a customer places an order</td>

          </tr>
          <tr class="">
            <td data-label="Attribute (Dimension)" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e38 ">Site Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e41 ">Name of the site where a customer places an order</td>

          </tr>
          <tr class="">
            <td data-label="Attribute (Dimension)" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e38 ">Order Channel</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e41 ">Channel from where an order originates Channels include Storefront,
              Endless Aisle, and Customer Service Center.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute (Dimension)" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e38 ">Business Channel</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e41 ">Business channel from where an order originates The business channels are
              B2C or B2B. </td>

          </tr>
          <tr class="">
            <td data-label="Attribute (Dimension)" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e38 ">Device Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e41 ">Device type used to place an order </td>

          </tr>
          <tr class="">
            <td data-label="Attribute (Dimension)" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e38 ">Customer Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e41 ">
              <p>Customer type: New or Returning </p>
              <p style="margin-bottom:0;">Returning customers have placed one or
                more registered orders. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute (Dimension)" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e38 ">Customer Registration</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e41 ">
              <p>Site registration status of a customer </p>
              <ul>
                <li><strong>Registered</strong>–Customers who placed an order with a registered account</li>

                <li><strong>Unregistered</strong>–Customers who placed an order without using a registered
                  account</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute (Dimension)" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e38 ">Local Code</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e41 ">Site locale code</td>

          </tr>
          <tr class="">
            <td data-label="Attribute (Dimension)" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e38 ">Local Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e41 ">Site locale name</td>

          </tr>
          <tr class="">
            <td data-label="Attribute (Dimension)" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e38 ">Realm Currency</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e41 ">Reporting currency used for all currency measures </td>

          </tr>
          <tr class="">
            <td data-label="Attribute (Dimension)" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e38 ">Product ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e41 ">Product ID</td>

          </tr>
          <tr class="">
            <td data-label="Attribute (Dimension)" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e38 ">Product Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e41 ">Product name</td>

          </tr>
          <tr class="">
            <td data-label="Attribute (Dimension)" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e38 ">Product Bundle</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e41 ">True if the product is a product bundle</td>

          </tr>
          <tr class="">
            <td data-label="Attribute (Dimension)" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e38 ">Base Product</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e41 ">True if the product is a base product</td>

          </tr>
          <tr class="">
            <td data-label="Attribute (Dimension)" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e38 ">SKU ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e41 ">Product SKU ID</td>

          </tr>
          <tr class="">
            <td data-label="Attribute (Dimension)" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e38 ">SKU Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e41 ">Product SKU name</td>

          </tr>
          <tr class="">
            <td data-label="Attribute (Dimension)" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e38 ">Promotion ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e41 ">Promotion ID</td>

          </tr>
          <tr class="">
            <td data-label="Attribute (Dimension)" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e38 ">Promotion Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e41 ">Promotion name</td>

          </tr>
          <tr class="">
            <td data-label="Attribute (Dimension)" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e38 ">Promotion Class</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e41 ">
              <p>Promotion class </p>
              <p style="margin-bottom:0;">The class includes Order, Product, and
                Shipping</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute (Dimension)" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e38 ">Campaign ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e41 ">Campaign ID</td>

          </tr>
          <tr class="">
            <td data-label="Attribute (Dimension)" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e38 ">Coupon ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e41 ">Coupon ID</td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:22.22222222222222%">
          <col style="width:64.81481481481481%">
          <col style="width:12.962962962962962%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d100730e273">Metric (Measure)</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d100730e276">Description</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d100730e279">Type</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Metric (Measure)" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e273 ">Units Sold</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e276 ">Number of units sold This metric is available only at an individual promo
              level. Due to double counting, it can’t be aggregated. </td>

            <td data-label="Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e279 ">Units</td>

          </tr>
          <tr class="">
            <td data-label="Metric (Measure)" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e273 ">Revenue Impact</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e276 ">
              <p>Value of goods and services discounted by the promotion </p>
              <ul>
                <li>Product class promotions Revenue is calculated using the value of the goods and
                  services that the promotion applies to.</li>

                <li>Order and shipping class promotions Revenue is calculated using the value of the
                  order.</li>

              </ul>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> When a shopper applies multiple promotions to an order, the value of the affected
                    goods and services is prorated uniformly between the promotions. Prorating prevents the
                    same revenue from being attributed to more than one promotion.</div>
                </div>
              </div>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e279 ">Currency</td>

          </tr>
          <tr class="">
            <td data-label="Metric (Measure)" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e273 ">Orders Placed</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e276 ">
              <p>Total number of orders </p>
              <p style="margin-bottom:0;">This metric is available only at an individual
                promo level. Due to double counting, it can’t be aggregated.</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e279 ">Units</td>

          </tr>
          <tr class="">
            <td data-label="Metric (Measure)" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e273 ">Uses</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e276 ">Number of times shoppers use a promotion</td>

            <td data-label="Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e279 ">Count</td>

          </tr>
          <tr class="">
            <td data-label="Metric (Measure)" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e273 ">Promotional Order Discounts</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e276 ">Sum of all order class promotion discounts</td>

            <td data-label="Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e279 ">Currency</td>

          </tr>
          <tr class="">
            <td data-label="Metric (Measure)" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e273 ">Promotional Shipping Discounts</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e276 ">Sum of all shipping class promotion discounts</td>

            <td data-label="Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e279 ">Currency</td>

          </tr>
          <tr class="">
            <td data-label="Metric (Measure)" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e273 ">Promotional Product Discounts</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e276 ">Sum of all product class promotion discounts</td>

            <td data-label="Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d100730e279 ">Currency</td>

          </tr>
        </tbody>
      </table>