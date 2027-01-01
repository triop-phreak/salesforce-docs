---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c774d0dc49c829610c227b5706b694c1471134b84897d32ba6b69e7b3c870db
title: Delete Redundant Prices from Read-Only Price Books in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_delete_prices_read_only_price_books.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_delete_prices_read_only_price_books.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b1d361a9011ae244d4099f53aef058250161bca15ecbfca0c892de9556e59fc3
description: After you switch to read-only price books, delete the matching prices left in the old storage system to speed up price book replication. The read-only price books already store those prices in the new system.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Delete Redundant Prices from Read-Only Price Books in B2C Commerce

After you switch to read-only price books, delete the matching prices left in the old storage system to speed up price book replication. The read-only price books already store those prices in the new system.

Complete your migration to read-only price books before you delete the redundant prices left in the old storage system.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Global Preferences** | **Retention Settings**.
2. Select **Remove Prices for Read-Only Price Books**.
3. Click **Apply**.

#### See Also

- [Update a Price in a Read-Only Price Book in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_update_a_price_in_a_read_only_price_book.htm&release=264.0.0&type=5 "The supported way to change a price in a read-only price book is to edit it in your PIM source and reimport. In an emergency, use this Business Manager workaround: create an editable price book holding the new price, which takes precedence until you reimport from the PIM and delete the override.")