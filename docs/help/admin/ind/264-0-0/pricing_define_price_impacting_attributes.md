---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fbe483bc39965b3494cfc643c459c2ce77cd8a14a624d355c4cf3a74ebd5362e
title: Set Price Impacting Attributes for Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_define_price_impacting_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_define_price_impacting_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f70ad45d06af9f55087b3a27ec40722116b5376be389eb4415dfc1369ecf4cb
description: Simplify the selling experience for your sales reps using price-impacting attributes when selling your product.
products:
  - Revenue Cloud
release: "264"
---
# Set Price Impacting Attributes for Products

Simplify the selling experience for your sales reps using price-impacting attributes when selling your product.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d187964e82">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d187964e82 ">To create price impacting attributes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d187964e82 ">
              <p>Salesforce Pricing Design Time</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Salesforce Pricing Run
                Time</p>
            </td>

          </tr>
        </tbody>
      </table>

Instead of manually calculating discounts or navigating complex product catalogs, sales reps can simply select desired product characteristics like color, size, or material. The price automatically updates in real-time, even applying specific discounts—for example, a 10% markdown for a red mobile phone.

This dynamic pricing capability significantly reduces quoting errors because sales reps can quickly configure precise product pricing and instantly determine the final price.

Before implementing attribute-based pricing, you must define attributes for your products and designate at least one product attribute as price-impacting.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important To create a valid attribute-based pricing rule, verify that the attribute is active and has **Is Price Impacting** selected.

To learn how to set attributes for products, see [Create Product Attributes in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.product_catalog_dyn_create_attributes.htm&language=en_US).

1. From App Launcher, find and select **Price Management**.
2. From the app navigation menu, select **Products**.
3. Select a product from the list. If you don’t see products on this page, change the list view to show All Products.
4. On the Related tab, under Overridden Inherited Attributes, select an attribute.
    
    If the desired attribute isn't available under Overridden Inherited Attributes, from the dropdown menu on the right of the Inherited Attributes section next to the desired attribute, select **Configure**.
    
    The attribute moves to the Overridden Inherited Attributes list.
5. On the Product Attribute Definition page, edit and select the **Is Price Impacting** option.