---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7058b7c467e0f2fa49f142805cb52e70f00dee483949368a6195d550c2536214
title: Manage Contract Prices or Discounts Manually
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_create_contract_prices_or_discounts_manually.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_create_contract_prices_or_discounts_manually.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c54431675ed458604162c87317cfc7a36fa1521c6e4c78db93b4caca03c187d8
description: Sales reps manually specify contract prices or discounts when they create a contract. When you create contract item prices and price adjustment schedules, the system applies the negotiated pricing and discounts to future business transactions.
products:
  - Revenue Cloud
release: "264"
---
# Manage Contract Prices or Discounts Manually

Sales reps manually specify contract prices or discounts when they create a contract. When you create contract item prices and price adjustment schedules, the system applies the negotiated pricing and discounts to future business transactions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d90873e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d90873e69 ">To use Contract Pricing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90873e69 ">Salesforce Pricing Design Time User</td>

          </tr>
        </tbody>
      </table>

Before you create pricing schedules, review these considerations.

- Review the start and end dates for products to make sure that they are within the contract's date range.
- Select a product selling model that is available in the price book for the product you’re adding.

## Manage Pricing Schedule by Using the Contract Pricing Schedule Component

To manage all products and their pricing schedules in one view, use the Contract Pricing Schedule component.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note The Contract Pricing Schedule component is available on contract pages only if an [admin adds the component to the pages](https://help.salesforce.com/s/articleView?id=ind.qocal_add_the_contract_pricing_schedule_component_in_revenue_cloud.htm&release=264.0.0&type=5 "Provide sales reps and contract managers with a simple, comprehensive interface for managing contract pricing by adding the Contract Pricing Schedule component to Contract pages. Customize the component to show only the information that your users need.").

1. From the App Launcher, find and select **Contracts**.
2. Open a contract.
3. On the Pricing Schedule tab, search for and add a product.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note You can’t add multiple instances of a product with the same product selling model to a contract.
4. Enter the discount type, discount value, and start date.
5. Enter any additional details, such as the end date, if needed.
6. Save your changes.
7. Click ![Show Actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/qocal_show_menu_button.jpg) next to the product and select **View**.
8. On the Contract Item Price subtab, enter a product selling model.
9. Save your changes and close the subtab.
10. Activate the contract.

## Manage Pricing Schedule by Using the Contract Item Prices Related List

To manage the pricing schedule for each product separately, use the Contract Item Prices related list.

1. From the App Launcher, find and select **Contracts**.
2. Open a contract.
3. In the Contract Item Prices related list, select New.**New**.
4. Enter the item, product selling model, and start date.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)
    
    Important Don’t add an item that has the same product selling model, start date, and end date as an existing item in the contract.
5. To enter pricing not based on volume, enter the discount type and value, or the contract price.
6. Save your changes.
7. To use volume-based pricing, create contract item price adjustment tiers.
    1. On the Contract Item Prices related list, click the entry in the Name column.
    2. Select an adjustment method.
    3. Open the Contract Item Price Adjustment Tiers related list.
    4. Click **New**.
    5. Select a tier type, and then enter the lower bound, upper bound, and tier values.
    6. Save your changes.
    7. Create more tiers.
8. Similarly, create additional contract item price records.
9. Activate the contract.