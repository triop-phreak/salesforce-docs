---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bea956feaa9359b390ebb186df63eb18826dc14c95c580bf99cea9e7dfe4b1f8
title: Define Prices in Price Books
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_define_prices_in_price_books.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_define_prices_in_price_books.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f666bda58a21713b3953eb1c30d450480df1eacb8ca9d8ee5e9a7762286e5845
description: A price book is essentially your company's master product catalog, containing a complete list of your products and services along with their specific selling prices.
products:
  - Revenue Cloud
release: "264"
---
# Define Prices in Price Books

A price book is essentially your company's master product catalog, containing a complete list of your products and services along with their specific selling prices.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d179958e84">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d179958e84 ">To create and manage cost books:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d179958e84 ">Salesforce Pricing Design Time User</td>

          </tr>
        </tbody>
      </table>

The main purpose of a price book is to ensure your sales team can provide consistent and accurate pricing for every customer. Businesses can maintain a standard, company-wide price book or create multiple, custom price books for different currencies, regions, or customer segments, giving them full control over their pricing strategy.

Price books work by directly connecting your products to your sales deals. When a sales representative creates a quote for a customer, they first select the appropriate price book. Then, as they add products to the deal, the correct price for each item is automatically pulled from the selected book. This simple connection streamlines the entire sales process, ensuring quotes are accurate and making it much easier to manage prices and forecast future revenue.

To ensure accurate pricing when creating a quote with bundled products, make sure all products in the bundle belong to the same price book.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note You can find price books in global search only by name or description, not by custom fields.

## Optional: Configure Price Book Page Layout

If you want to associate your price book to a cost book, you’ll need to configure your page layout to show the cost book entry field.

1. From the Object manager, search for and select the **Price Book** object.
2. Select Page Layouts, and then click **Price Book Layout**.
3. In the palette, click **Fields**.
4. Drag and drop the **Cost Book** field to the Price Book’s page layout.
5. Save your changes.

## Create a Price Book

All Salesforce orgs include a predefined Standard Price Book. However, you can create and activate any number of custom price books based on your business needs. Once active, sales reps can select them when adding products to opportunities.

1. From App Launcher, find and select **Price Management**.
2. From the app navigation menu, select **Price Books**.
3. On the Price Books page, click **New**.
4. Give your price book a name.
5. If necessary, specify these details:
    1. Provide a description.
    2. Set a date range to determine the price book’s validity.
    3. Set the price book as active.
    4. Optionally, associate your price book with a cost book.
6. Save your changes.

## Add Price Book Entries

A price book entry is the record of a product or service and its list price within a specific price book.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important You can’t change the product selling model after you associate it with a price book entry. If you migrate to Revenue Cloud and want to update an existing price book entry, ask your Salesforce admin to raise a support ticket.

1. From App Launcher, find and select **Price Management**.
2. From the app navigation menu, select Price Books, and then select a price book.
3. Click the Price Book Entries tab.
4. Click **New**.
5. Specify these details.
    1. Search for and select a product.
    2. Search for and select a price book.
    3. Enter a list price for your product.
    4. If necessary, select the product selling model.
6. Save your changes.