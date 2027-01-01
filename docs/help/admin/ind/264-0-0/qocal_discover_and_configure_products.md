---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 10d108ad1bf545c6ad2c4fcc85501995bcacf95617de96cf1c4a4b7d1b770ee9
title: Discover and Configure Products for Transactions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_discover_and_configure_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_discover_and_configure_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd51eae74cf76c97a14831a47bdd0afc71da501c1b3dd3f465279ba3eb4bb8b3
description: Browse catalogs, view product lists, configure products, and add items to your quotes or orders.
products:
  - Revenue Cloud
release: "264"
---
# Discover and Configure Products for Transactions

Browse catalogs, view product lists, configure products, and add items to your quotes or orders.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d68938e67">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d68938e67 ">To view catalogs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d68938e67 ">Read on catalogs</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d68938e67 ">To view products:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d68938e67 ">Read on products</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d68938e67 ">To add products to quotes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d68938e67 ">Edit on quotes</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d68938e67 ">To add products to orders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d68938e67 ">Edit on orders</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d68938e67 ">To browse for products:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d68938e67 ">
              <ul>
                <li>Use Product Discovery</li>

                <li>Manage <span>Revenue Cloud</span></li>

                <li>Run Flows</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Product Discovery provides a centralized workspace to find and filter products based on specific criteria. Use this page to select buying options, configure bundles, and select quantities before adding them to a transaction.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important Revenue Cloud doesn’t support adding or editing products via the standard buttons in the Quote Line Items or Order Products related lists.

Find and select products from a catalog to populate your quote or order. Use the Product Discovery workspace to complete these selections.

1. Open a quote, order, or account record.
2. Click **Browse Catalogs** on a quote or order page, or click **View Catalogs** on an account page.
3. Select a catalog and click **Next**.
4. Filter the product list to find specific items, then select your quantities.
5. Select buying options or configuration settings.
    
    ![Browse Catalog page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/qocal_browse_catalogs.png)
    
    - Click **Show buying options (1)** if product selling models exist for the item.
    - Click **Configure (2)** for configurable products to set up specific attributes or bundles.
    - Use the **Add or Configure** button within the buying options window if you change the default selection.
    
    ![The Configure and Add buttons on the Buying options dialog box.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/considerations_browse_product_partner_selling_model_options.jpg)
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)
    
    Important The buying option that you select determines the product selling model and list price of the quote line item. After you add the product to the quote, you can’t change its product selling model. To use a different model, delete the quote line item and add the product again with a different buying option.
6. Click **Add (4)** or **Add Selection to Quote (5)** to move products to the **New Quote Line Items list (3)**. This is also known as the preview component. If you save your changes after configuring a product, the system creates the quote line item even if it doesn't appear in the preview component.
7. Click **Add Items to Quote (6)** to add your selections as unsaved transient lines to the transaction.
8. Save the quote or order before you attempt to edit the lines.
    
    For products that use derived pricing, the system calculates the final price only after you add the product to the transaction.

Review eligibility requirements, direct saving options, and derived pricing behavior to ensure accurate product selection and transaction totals.

- Save your quote on the Browse Catalogs page to save products directly if the quote page lacks the Transaction Line Editor component.
- Select the **All Products** checkbox to add only the eligible products from the shown list.
- The list price is 0 for derived pricing products until the system calculates the final price after you add the item to the transaction.