---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 31df2f5c3f74fdcd617497c0f062a6903acb36ebeab995b8071ccc04bad6ac55
title: Create Price Adjustment Tiers for Volume Discounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_create_price_adjustment_tiers_volume_discounts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_create_price_adjustment_tiers_volume_discounts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1513dd0f7e73ce2e3fb9335bd738c66cb087ccb3e0e119c5fbea50d293c47faa
description: Set up pricing rules that automatically adjust prices and offer discounts based on the quantities purchased by creating price adjustment tier records. You can use them to implement various strategies, including both volume or tiered discounts. This adjustment type enables you to define a product's price based on the number of items being sold.
products:
  - Revenue Cloud
release: "264"
---
# Create Price Adjustment Tiers for Volume Discounts

Set up pricing rules that automatically adjust prices and offer discounts based on the quantities purchased by creating price adjustment tier records. You can use them to implement various strategies, including both volume or tiered discounts. This adjustment type enables you to define a product's price based on the number of items being sold.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d119686e80">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d119686e80 ">To create price adjustment tiers:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d119686e80 ">
              <p style="margin-bottom:0;">Salesforce Pricing Design Time</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important Before you create a price adjustment tier record, ensure that your Salesforce org has a product selling model and has products added to a price book.

Salesforce Pricing provides a predefined Standard Price Adjustment Tier that you can use, or you can create a custom one.

1. From the App Launcher, find and select **Price Management**.
2. From the app navigation menu, select **Price Adjustment Schedules**.
3. Change the list view to All Price Adjustment Schedules.
4. Click **Standard Price Adjustment Tier**.
    
    If your price adjustment schedule is active, deactivate it before adding more records.
5. Select **Standard Price Adjustment Tier**.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_tip.png)
    
    Tip For faster record creation, you don't always need to navigate through menus. You can directly select **Price Adjustment Tiers** from the app launcher to create a new price adjustment tier record. Then, you can follow along from step 6.
6. Click **New**.
7. Specify these details to create a price adjustment tier record.
    1. Select a product.
    2. Select a product selling model.
    3. Select the price adjustment schedule that must be associated with this price adjustment tier record.
        
        ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)
        
        Important You can't create standalone price adjustment tier records. Associate each record with a price adjustment schedule of type **Volume**.
    4. Select the tier type.
        
        - Select Percentage if the discount on the product is applied as percentage.
        - Select Amount if the discount on the product is applied as a flat amount.
        - Select Override if the discount amount falls outside the pricing policy's rule.
    5. Specify the tier value.
        
        If the tier type is Percentage, the tier value is the percentage value of the discount, for example, 10%. If the tier type is Amount, the tier value is the flat amount of the discount, for example, US$100.
    6. Enter the Lower Bound and Upper Bound values.
        
        These values represent the minimum and maximum quantity of discount that can be applied to the product.
        
        ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)
        
        Important The lower and upper bound values in the volume-based discounts decision table are inclusive, and the tiers can't overlap.
    7. Enter the effective date range.
        
        ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)
        
        Important
        
        - Price adjustment tiers with the same effective date must have consecutive lower and upper bound values, with no gaps.
        - To prevent calculation errors, especially when multi-currency is disabled, don't create duplicate Price Adjustment Tier records. For a unique combination of Product, Product Selling Model, Price Adjustment Schedule, Currency, and Effective Dates, make sure that the quantity ranges (Lower and Upper Bounds) don't overlap.
8. Save your changes.
9. On the Price Adjustment Schedule’s page, select **Active** to activate your Price Adjustment Tier adjustment schedule.

#### See Also

- [Create Price Adjustment Schedules](https://help.salesforce.com/s/articleView?id=ind.pricing_create_price_adjustment_schedules.htm&type=5&language=en_US)