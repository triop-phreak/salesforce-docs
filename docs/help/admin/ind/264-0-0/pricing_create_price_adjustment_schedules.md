---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4404a2d125612b2f1f6cc73490804d33e2430d562eb634cac19eaee3af5af383
title: Create and Manage Price Adjustment Schedules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_create_price_adjustment_schedules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_create_price_adjustment_schedules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 21cb3a1345e8f2918edc76d519e882c46fc9522a0eee04a4366275d0a7ffe3a4
description: Define price adjustment schedules and set volume, attribute, or bundle-based discounts for your products.
products:
  - Revenue Cloud
release: "264"
---
# Create and Manage Price Adjustment Schedules

Define price adjustment schedules and set volume, attribute, or bundle-based discounts for your products.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d171076e82">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d171076e82 ">To create price adjustment schedules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d171076e82 ">
              <p style="margin-bottom:0;">Salesforce Pricing Design Time</p>
            </td>

          </tr>
        </tbody>
      </table>

Salesforce Pricing comes with several predefined price adjustment schedules that you can use right out of the box, including:

- [Standard Attribute Based Adjustment](https://help.salesforce.com/s/articleView?id=ind.pricing_create_attribute_based_adjustments.htm&language=en_US)
- [Standard Bundle Based Adjustment](https://help.salesforce.com/s/articleView?id=ind.pricing_create_bundle_based_adjustments.htm&language=en_US)
- [Standard Price Adjustment Tier](https://help.salesforce.com/s/articleView?id=ind.pricing_create_price_adjustment_tiers_volume_discounts.htm&language=en_US)

You can use these, or create custom price adjustment schedules tailored to your business rules. Any existing price adjustment schedule can also be easily cloned, saving you time.

To create a price adjustment schedule record, follow these steps:

1. From App Launcher, find and select **Price Adjustment Schedules**.
2. Click **New**.
3. Give your price adjustment schedule a name.
4. Select the **Adjustment Method**.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d171076e166-option" id="d171076e170">Range</th><td style="vertical-align:top;" headers="d171076e166-desc d171076e170">Select this option if you want to give all your products the same discount options. For example, you can give a flat discount of 10% when a customer purchases 10 items or more.</td></tr><tr class=""><th style="vertical-align:top;" headers="d171076e166-option" id="d171076e179">Slab</th><td style="vertical-align:top;" headers="d171076e166-desc d171076e179">Select this option if you want to give different discounts based on the conditions set. For example, you can give the customer a discount of 10% for the first 10 items and 15% when they purchase 11–20 items.</td></tr></tbody></table>
5. Select the **Schedule Type**.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d171076e196-option" id="d171076e200">Volume</th><td style="vertical-align:top;" headers="d171076e196-desc d171076e200">Select this option if you want to give a discount based on the quantity. For example, a flat discount of 10% on purchase of 50 items or more.</td></tr><tr class=""><th style="vertical-align:top;" headers="d171076e196-option" id="d171076e209">Attribute</th><td style="vertical-align:top;" headers="d171076e196-desc d171076e209">Select this option if you want to give discounts based on the attributes associated with the product. For example, a discount of $50 on all red mobile phones.</td></tr><tr class=""><th style="vertical-align:top;" headers="d171076e196-option" id="d171076e218">Bundle</th><td style="vertical-align:top;" headers="d171076e196-desc d171076e218">Select this option if you want to give a discount on different items sold together as a single product. For example, a discount of 10% if your customer purchases a television with a warranty.</td></tr></tbody></table>
6. Provide an effective date range.
    
    The Effective From date specifies the date and time from when the discount is applied to the product. If you don’t choose an Effective To date, the discount applies indefinitely.
7. Save your changes.

You can modify price adjustment schedule records in two ways: by updating the fields that have the ![Edit icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_edit_icon.png)icon. If you update the price details, another record is created.