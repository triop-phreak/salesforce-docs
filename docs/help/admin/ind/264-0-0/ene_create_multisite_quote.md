---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ee0de7f265f010f9a8bb94bece331d381f8c7496d35f955b9094e0717b4f1a0
title: Create a Multisite Quote
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ene_create_multisite_quote.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ene_create_multisite_quote.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a7d2b87bd0499676745a86f0c9e8c29be41dfc3e5609f57d8765c24436985220
description: Generate a quote for an opportunity with multiple sites by selecting catalogs and configuring plan details.
products:
  - Energy and Utilities
release: "264"
---
# Create a Multisite Quote

Generate a quote for an opportunity with multiple sites by selecting catalogs and configuring plan details.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d75734e70">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d75734e70 ">To create user profiles and users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75734e70 ">Energy &amp; Utilities Cloud Features</td>

          </tr>
        </tbody>
      </table>

1. From the Opportunity record page, click **Create Multisite Quote**.
2. Enter essential details, such as the quote name and description.
3. Click **Create Quote**.
    
    You receive a custom notification with the quote details once the automated process creates the quote and copies the associated site data into the quote line item recipient records.
4. Open the quote and navigate to the **Sites** tab.
5. Use the view options to organize the site data based on relevant criteria, such as the service type.
6. Group the required sites together.
    1. Select the organized sites you want to group.
    2. Click **Manage Group**.
    3. Add the sites to a new group or an existing group.
    4. Click **Save**.
7. View the newly created group by selecting the **View by Group** option.
8. Select the group, and then click **Browse Catalog**.
9. Select a catalog, select a category, and then select a product.
10. Click **Save Quote**.
11. Configure the product.
    1. Click the **Configure** option available at the quote line item.
    2. Select the required values for the product attributes (for example, the payment method).
    3. Click **Save and Exit**.
12. Price each site individually by clicking the **Split** option at the group quote line item level.
13. Review the final quote structure to ensure all details are appropriate before generating an order.
14. Once the quote is approved by the customer, click **Create Order** to initiate the order creation process.
15. Activate the order by clicking the **Activate** option.