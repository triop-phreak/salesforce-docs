---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93a7f1439658c2cf9408c64f175da412f933433869fb423405b2b5c76e649fb8
title: Create Bundle Based Adjustments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_create_bundle_based_adjustments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_create_bundle_based_adjustments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 337edd29715d06696772f30772a3d47dc2d0887010a09731b2bc13302b12b5f0
description: Define bundle based adjustments to calculate discounts for products being sold as a bundle.
products:
  - Revenue Cloud
release: "264"
---
# Create Bundle Based Adjustments

Define bundle based adjustments to calculate discounts for products being sold as a bundle.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d174783e80">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d174783e80 ">To create bundle based adjustment records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d174783e80 ">
              <p style="margin-bottom:0;">Salesforce Pricing Design Time</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important Before you create bundle based adjustments, ensure that your Salesforce org is set up with these details.

- A product, its root bundles, and the parent product.
- All of these products must be associated with a price book.
- Product selling model and a selling model for the parent product and root bundle.

To understand more about bundled products, and how to set them, see [Create Bundled Products](https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_bundled_products.htm&language=en_US).

Salesforce Pricing provides a predefined Standard Bundle Based Adjustment that you can use, or you can create a custom one.

1. From the App Launcher, find and select **Price Management**.
2. From the app navigation menu, select **Price Adjustment Schedules**.
3. Change the list view to All Price Adjustment Schedules.
4. Click **Standard Bundle Based Adjustment**.
    
    If your price adjustment schedule is active, deactivate it before adding more records.
5. Select **Bundle Based Adjustment**.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_tip.png)
    
    Tip For faster record creation, you don't always need to navigate through menus. You can directly select **Bundle Based Adjustments** from the app launcher to create a new price adjustment tier record. Then, you can follow along from step 6.
6. Click **New**.
7. Specify these details to create a bundle based adjustment record.
    1. Select a root bundle.
    2. Select the root bundle selling model.
    3. Select the parent product.
    4. Select the parent product selling model.
    5. Select a product.
    6. Select a product selling model.
    7. Select the adjustment type.
        
        - Select Percentage if the discount on the product is applied as percentage.
        - Select Amount if the discount on the product is applied as a flat amount.
        - Select Override if the discount amount falls outside the pricing policy's rule.
    8. Specify the adjustment value.
    9. Enter the effective date range.
    10. Select the price adjustment schedule.
8. Save your changes.
9. On the Price Adjustment Schedule’s page, select **Active** to activate your Bundle Based Adjustment.