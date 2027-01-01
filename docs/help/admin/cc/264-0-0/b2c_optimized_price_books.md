---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5834e1a84e893014a54c0cd037f3755eb6deedc48effcc328330f839ddd582f0
title: Read-Only Price Books in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_optimized_price_books.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_optimized_price_books.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8863a7328fed1632d68453f15d985e7fa9b09986c7f3fffa6beaf93ef8a77271
description: Read-only price books are XML-based price books that import at least 60% faster than standard editable price books and can hold up to 300 million prices. Read-only price books are helpful for merchants who manage prices in a third-party PIM and import frequently. The tradeoff for increased import speed is that you can't edit individual prices through the standard Business Manager process.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Read-Only Price Books in B2C Commerce

Read-only price books are XML-based price books that import at least 60% faster than standard editable price books and can hold up to 300 million prices. Read-only price books are helpful for merchants who manage prices in a third-party PIM and import frequently. The tradeoff for increased import speed is that you can't edit individual prices through the standard Business Manager process.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note To use read-only price books, an admin must enable the High Scale Price Books feature switch.

A read-only price book is an XML-based price book that imports a minimum of 60% quicker than a standard editable price book. Read-only price books don’t require product indexing for prices to take effect in the search index. Read-only price books can hold up to 300 million prices and are especially helpful for customers with large amounts of prices that need frequent updating. We recommend removing old price books and price entries to remain within the quota for optimal storefront performance.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note To import your current price books as read-only price books, enable the Import **All Prices Books as Read Only** preference by clicking App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then going to **Administration > Global Preference > Import and Export**. Then reimport your price books.

Because of the underlying storage technology used in read-only price books, you can't update individual prices or price tables using the standard Business Manager process. To update prices, edit them in your PIM and reimport the price book. If you need to change a price immediately, use the Business Manager [workaround](https://help.salesforce.com/s/articleView?id=cc.b2c_update_a_price_in_a_read_only_price_book.htm&release=264.0.0&type=5 "The supported way to change a price in a read-only price book is to edit it in your PIM source and reimport. In an emergency, use this Business Manager workaround: create an editable price book holding the new price, which takes precedence until you reimport from the PIM and delete the override.").

Consider using read-only price books if you’re a third-party PIM for price management and frequently import product prices to Business Manager. We don't recommend this feature for merchants who maintain a few price books directly in Business Manager.

When importing a read-only price book, we recommend importing the price book to your staging instance. Then replicate the price book to your production instance.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note To let child price books override their parent price books, enable the pricing preference Enable Price Books Override by clicking App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then going to **Administration > Global Preference > Pricing Preferences**. This feature doesn't work if you have a mix of editable and read-only price books. If you have a mix of price book types, the editable price book always overwrites the read-only price.

- **[Delete Redundant Prices from Read-Only Price Books in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_delete_prices_read_only_price_books.htm&release=264.0.0&type=5)**  
    After you switch to read-only price books, delete the matching prices left in the old storage system to speed up price book replication. The read-only price books already store those prices in the new system.
- **[Update a Price in a Read-Only Price Book in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_update_a_price_in_a_read_only_price_book.htm&release=264.0.0&type=5)**  
    The supported way to change a price in a read-only price book is to edit it in your PIM source and reimport. In an emergency, use this Business Manager workaround: create an editable price book holding the new price, which takes precedence until you reimport from the PIM and delete the override.