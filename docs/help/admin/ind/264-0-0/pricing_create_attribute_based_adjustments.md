---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e6ea396ba8f3725d906d94ecff44d226699b4966960cb608e89c1d0d96e7411
title: Create Attribute Based Adjustments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_create_attribute_based_adjustments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_create_attribute_based_adjustments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68bd914ae29dc49071eefa36a9e30619a6d63c4964b463190a382a6ed484b3e1
description: Set up pricing rules that automatically adjust prices and offer discounts based on a product's price-impacting attributes by creating attribute-based adjustment records.
products:
  - Revenue Cloud
release: "264"
---
# Create Attribute Based Adjustments

Set up pricing rules that automatically adjust prices and offer discounts based on a product's price-impacting attributes by creating attribute-based adjustment records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d221684e80">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d221684e80 ">To create attribute based adjustment records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d221684e80 ">
              <p style="margin-bottom:0;">Salesforce Pricing Design Time</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d221684e80 ">To access the Attribute Adjustment Condition object:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d221684e80 ">Salesforce Pricing Manager</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important Before you create an attribute based adjustment record, ensure that your Salesforce org has a product selling model and has products added to a price book. Define attributes to your products and ensure that at least one is price-impacting.

Salesforce Pricing provides a predefined Standard Attribute Based Adjustment that you can use, or you can create a custom one.

1. From the App Launcher, find and select **Price Management**.
2. From the app navigation menu, select **Price Adjustment Schedules**.
3. Change the list view to All Price Adjustment Schedules.
4. Click **Standard Attribute Based Adjustment**.
    
    If your price adjustment schedule is active, deactivate it before adding more records.
5. Select **Attribute Based Adjustment**.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_tip.png)
    
    Tip For faster record creation, you don't always need to navigate through menus. You can directly select **Attribute Based Adjustments** from the app launcher to create a new price adjustment tier record. Then, you can follow along from step 6.
6. Click **New**.
7. Specify these details to create a price adjustment tier record.
    1. Select a product.
    2. Select a product selling model.
    3. Select the adjustment type.
        
        - Select Percentage if the discount on the product is applied as percentage.
        - Select Amount if the discount on the product is applied as a flat amount.
        - Select Override if the discount amount falls outside the pricing policy's rule.
    4. Specify the adjustment value.
    5. Enter the effective date range.
8. Click **Next**.
9. Set the condition for when the attribute based adjustment is applied.
10. Save your changes.
11. On the Price Adjustment Schedule’s page, select **Active** to activate your Attribute Based Adjustment.

#### See Also

- [Create Price Adjustment Schedules](https://help.salesforce.com/s/articleView?id=ind.pricing_create_price_adjustment_schedules.htm&type=5&language=en_US)