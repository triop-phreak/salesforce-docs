---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 191d5c9229144d27909484604f006660574d20e60b77594fa43b88f7e6fc8fc1
title: Add Products to a Ramp Deal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_considerations_configuring_products_with_ramp_deals.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_considerations_configuring_products_with_ramp_deals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0668685fe3459ab1a40ccbb37e69f37cba9122d19d835c3ffc6659b94b3ed48d
description: After creating the ramp structure, add products to segments.
products:
  - Revenue Cloud
release: "264"
---
# Add Products to a Ramp Deal

After creating the ramp structure, add products to segments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license, the Revenue Cloud Advanced license, or the Revenue Cloud Billing license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d183195e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d183195e77 ">To manage ramp deals for quote line item groups:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d183195e77 ">Create on Quotes</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d183195e77 ">To manage ramp deals for order product groups:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d183195e77 ">Create on Orders</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important Before you begin, complete steps 5 to 7 in [Prerequisites: Ramp Deals for Groups](https://help.salesforce.com/s/articleView?id=ind.qocal_set_up_ramp_deals_for_groups.htm&language=en_US) to select a catalog and then add products from the catalog to their associated record pages.

1. Click **Show more actions** on the segment, then click **Browse Catalogs**.
2. Select a catalog, and then click **Next**.
3. Add products, and then click **Next**.
4. Select the group ramp segments to add products to:
    
    - **Current Segment Only**: Adds products as non-ramped lines.
    - **Current and Subsequent Segments**: Adds rampable products as ramped lines and other products as non-ramped lines.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note You see the options to select segments only after your admin configures the Discover Products flow.

After adding products, update quantities, discounts, and configurations on each line. Configuration changes propagate to subsequent segments automatically.