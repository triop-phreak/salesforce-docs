---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6bff0ea1a055c5a00bb89270043cf4adf16d4a93041d2118a0b59cde9084454b
title: Create a Product Ramp Segment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_product_ramp_segments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_ramp_segments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a346840582aeb41ed1b9c32ec7aa580590a1b0fe4e65d879aa3a5375e971e61
description: A ramp deal is a type of sales agreement where price and volume vary across time periods. A ramp segment is a specific period within a ramp deal during which certain prices and volume are in effect.
products:
  - Revenue Cloud
release: "264"
---
# Create a Product Ramp Segment

A ramp deal is a type of sales agreement where price and volume vary across time periods. A ramp segment is a specific period within a ramp deal during which certain prices and volume are in effect.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license, the Revenue Cloud Advanced license, or the Revenue Cloud Billing license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d113825e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d113825e77 ">To create a ramp segment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d113825e77 "> Manage Product Catalog</td>

          </tr>
        </tbody>
      </table>

Considerations for product ramp segments.

- You can associate only static simple and configurable simple products with ramp segments.
- You must assign a term-defined product selling model to a product and then use the combination of the term-defined product selling model and the product to create a ramp segment.
- A product can have only one ramp segment of the same segment type — for example, a product can have only one yearly product ramp segment.

1. Before you create a product ramp segment, turn on Ramp Deals for Lines in Quotes and Orders.
    1. From Setup, in the Quick Find box, find, and select **Revenue Settings**.
    2. Turn on Ramp Deals for Lines in Quotes and Orders.
2. From the App Launcher, find and select **Product Catalog Management**.
3. From the product list, click the simple product for which you want to create ramp segments.
4. Go to the Related tab for the product.
5. From the Product Ramp Segments related list, click **New**.
6. In the New Product Ramp Segment window, specify the following:
    - Select a term-defined product selling model.
    - To try the product at no additional cost for a specified duration, under Segment Type select **Free Trial**, enter a trial duration, and select the duration type. For example, to offer a 1-month trial at no additional cost, enter 1 in the Trial Duration field and select **Month** under Duration Type. To associate a trial segment at no additional cost with a product, first associate a yearly or custom segment with that product.
    - To create a segment for a specific number of years, select **Yearly** under Segment Type. Leave the Trial Duration and Duration Type fields blank.
    - To create a segment for a custom duration, select **Custom** under Segment Type. Leave the Trial Duration and Duration Type fields blank.
7. Save your changes.