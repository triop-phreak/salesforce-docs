---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93d52f2d3c020bd8dc8a33dc5c5f8223db2983fd9a14f905acc093f214f6a984
title: Create a Quoted Order from Web
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_create_quote.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_create_quote.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 115351f0c98096882a698858a4b7103d8fc36d1b16b6fdb5a2499df4cb79f97e
description: Field reps build quoted orders directly from the web by selecting an account, browsing a price book, and adding products from the catalog. Set quantities and discounts at the line level, or apply a header-level adjustment across the entire quote using a percentage or fixed amount. Generate a PDF to review, edit, or email before submitting the quote for approval, keeping the sales cycle moving without leaving the browser.
products:
  - Life Sciences
release: "264"
---
# Create a Quoted Order from Web

Field reps build quoted orders directly from the web by selecting an account, browsing a price book, and adding products from the catalog. Set quantities and discounts at the line level, or apply a header-level adjustment across the entire quote using a percentage or fixed amount. Generate a PDF to review, edit, or email before submitting the quote for approval, keeping the sales cycle moving without leaving the browser.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d256808e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d256808e66 ">To create a quoted order from web:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d256808e66 ">Life Sciences Commercial User permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Quote**.
2. Click **New Quote**.
3. Enter a name.
4. Select an account.
5. Select a billing contact type and then select a shipping contact type.
6. Save your changes.
7. Select **Browse Catalog**, and then select a price book.
8. Click **Next**.
9. Select a catalog, and then click **Next**.
10. Search for and add products.
11. To add products manually, perform the following.
    
    1. Select **Related**.
    2. Select **Add Product**.
    3. Select the products, and click **Next**.
    4. Enter quantities and discount percentage for all the selected products.
    5. Save your changes.
    
    When you edit line items, save your quote to see the updated prices, discounts, and totals.
12. To apply a header-level discount, select **Manage Header Adjustment**.
    1. Select the adjustment type as either **Percentage** or **Amount**.
    2. If you select Percentage, enter a value. If you select Amount, select a distribution logic, and then a value.
    3. Click **Apply**.
13. To apply a manual discount at the line level, for the line item you want to add a discount, perform the following.
    1. Select the adjustment type as either **Percentage** or **Amount**.
    2. If you select Percentage, enter a value. If you select Amount, select a distribution logic, and then a value.
14. Save your changes and submit the quoted order.
15. Click **Generate PDF**.
    
    You can view, edit, and email the PDF.
16. Click **Submit**.
    
    Quoted orders created on the web syncs to its territory. So, field reps can see orders, even the ones created on the web, for their territories on their iPads.