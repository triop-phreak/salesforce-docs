---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 83ba702d6e08e62d4439ed062721f114fab47ecbf15b8269fc66876501d91d1f
title: Update a Price in a Read-Only Price Book in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_update_a_price_in_a_read_only_price_book.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_update_a_price_in_a_read_only_price_book.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c934a989ad01e63b5e67e56a6f76c431558a8fdee8c0eeb2773bb6aed070b97
description: "The supported way to change a price in a read-only price book is to edit it in your PIM source and reimport. In an emergency, use this Business Manager workaround: create an editable price book holding the new price, which takes precedence until you reimport from the PIM and delete the override."
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Update a Price in a Read-Only Price Book in B2C Commerce

The supported way to change a price in a read-only price book is to edit it in your PIM source and reimport. In an emergency, use this Business Manager workaround: create an editable price book holding the new price, which takes precedence until you reimport from the PIM and delete the override.

The workaround involves creating an editable price book with the new price and rebuilding the search indexes. Because editable price books always take precedence over read-only price books, the new price takes effect. We recommend you update the price in the XML source and delete all updated price books by the end of the day.

This workaround requires the High Scale Price Books feature. If it isn't already on, ask your Salesforce admin to enable it.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **Products and Catalogs** | **Price Books**.
2. Click **New**.
3. Enter an ID for the price book.
4. Select a currency and click **Apply**.
5. On the Site Assignments tab, select one or more sites to assign the price book to and click **Apply**.
6. On the Price Definitions tab, search for the product that you want to update the price for.
7. Enter a new price in the Price Table column and click **Apply**.
8. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **Search** | **Search Indexes**.
9. Select **Product Index** and click **Rebuild**.
10. After you've updated the price in your PIM and reimported using read-only price books, delete the price book created for the override.
    1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **Products and Catalogs** | **Price Books**.
    2. Select the override price book and click **Delete**.

#### See Also

- [Delete Redundant Prices from Read-Only Price Books in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_delete_prices_read_only_price_books.htm&release=264.0.0&type=5 "After you switch to read-only price books, delete the matching prices left in the old storage system to speed up price book replication. The read-only price books already store those prices in the new system.")