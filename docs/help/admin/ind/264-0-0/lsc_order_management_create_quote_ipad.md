---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 85075650d47913b578d5dc1d755ac009e48981b2b0c42548895f58de71ff8506
title: Create a Quoted Order from iPad
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_create_quote_ipad.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_create_quote_ipad.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7910edc40e48100850a6316bcdf19df278aa9406f5ced5e1ad25a03797282478
description: From an iPad, create quoted orders from multiple pages. Field reps typically create quoted orders after they complete a store check.
products:
  - Life Sciences
release: "264"
---
# Create a Quoted Order from iPad

From an iPad, create quoted orders from multiple pages. Field reps typically create quoted orders after they complete a store check.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

You can create quotes from a mobile device from these pages.

- Account related list
- Visit record
- The Quoted Orders tab in Visits
- Visit related list
- Quoted Order

You can start a quoted order from any of these pages. These steps show the most common path from a visit.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d148117e90">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d148117e90 ">To create a quoted order from iPad:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d148117e90 ">Life Sciences Commercial User permission set</td>

          </tr>
        </tbody>
      </table>

1. From the iPad's homepage, go to the **Visits** tab.
2. Select **Quoted Orders**.
3. Enter the quote details, such as the account and billing information.
    
    The fields appear based on the page layout configured by your admin.
4. Save your changes.
5. Select **Add line items**.
6. Select a price book, and then click **Continue to select products**.
7. Select products. You can select one of these options.
    
    - Products from Last Order
    - Store Assortments
    - Add products manually
8. Click **Continue**.
9. To see all products, select **All Products**.
    
    The list shows only the products with a list price currency that matches the currency you selected as quote currency. If you don't select a quote currency, products matching the currency specified for your profile are shown instead. If no product matches either currency, no products are shown.
10. To see priority products, select **Priority Products**.
    
    The product list shows up only if your Salesforce admin has set up a store assortment for the account.
11. Select the products you want to add in the quoted order, and click **Add to quote**.
    
    Products aren't grouped by either category or brand in the browse catalog products.
12. Enter quantities for each product.
    
    Pricing gets calculated automatically.
13. To add a manual discount to a quote line item, perform these steps.
    
    1. Select the discount type. You can select either **Amount** or **Percentage**.
    2. Enter the value, and click **Apply**.
    
    When you edit line items, save your quote to see the updated prices, discounts, and totals.
14. To apply a header-level discount, perform these steps.
    1. For Order Discount at the bottom of the page, click **Add**.
    2. Select the discount type.
        
        These are the available options.
        
        - Amount
        - Percentage
        - Override Total
    3. Enter the value.
    4. If you select Amount, select a distribution type.
    5. Click **Apply**.
15. Hover over a quote line item to view its detailed, step-by-step price breakdown.
    
    Depending on how pricing is configured, you can access this breakdown in both online and offline modes, or exclusively while online.
16. To verify the added details, click **Review**.
    
    If a disclaimer is configured, it appears on the screen.
17. If configured, add your signature.