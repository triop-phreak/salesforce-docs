---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8db4f0841402fb1214071257a2ea12600c09e506f48c8a138ff8d09b2cbbd22d
title: Configure Ramp Segments in Ramp Deals for Lines
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_configure_ramp_segments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_configure_ramp_segments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c9151b86bcea6424a51e31201e0844a586f3720a3ca094d3dee5fbf9951b808
description: Divide transaction lines into ramp segments with varying prices and quantities over time.
products:
  - Revenue Cloud
release: "264"
---
# Configure Ramp Segments in Ramp Deals for Lines

Divide transaction lines into ramp segments with varying prices and quantities over time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license, the Revenue Cloud Advanced license, or the Revenue Cloud Billing license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d115763e77">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d115763e77 ">To configure ramp segments in quotes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d115763e77 ">Create on Quotes</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d115763e77 ">To configure ramp segments in orders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d115763e77 ">Create on Orders</td>

          </tr>
        </tbody>
      </table>

Ensure Ramp Deals for Lines in Quotes and Orders is turned on and the product has a ramp segment configured.

1. From the App Launcher, find and select **Quotes** or **Orders**.
2. Open the quote or order that contains the rampable product as a line item.
3. Open the tab with the Transaction Line Editor component.
4. From the quick action menu on the rampable quote line item, select **Ramp**.
    
    The Ramp Deal window opens.
5. Enter a subscription term in months for the ramped line item.
6. Select a segment type-Annual or Custom.
7. Enter a trial term in days if you enabled a trial segment for the product.
8. Click to generate your segments.
9. Edit the discount and quantity details for each segment as required.
10. Click **Update Segments** to recalculate prices.
11. Save your changes.

View pricing in the Line Item Details tab or hover over Total Price in Transaction Line Editor.

- **[Create a Product Ramp Segment](https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_ramp_segments.htm&release=264.0.0&type=5)**  
    A ramp deal is a type of sales agreement where price and volume vary across time periods. A ramp segment is a specific period within a ramp deal during which certain prices and volume are in effect.