---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 71bd8a7477c6e39a197bce25eaad30d41efc5d85e9f2cea54a447c13ddc2af63
title: Assign a Price Book to a Site in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_assigning_a_pricebook_to_a_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_assigning_a_pricebook_to_a_site.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 83d1439ea18826b501696341801e98e4a0d581bf41401b9f2ee7c550d438ec75
description: For a Price Book to be effective in the storefront, assign it to a site.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Assign a Price Book to a Site in B2C Commerce

For a Price Book to be effective in the storefront, assign it to a site.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **Products and Catalogs** | **Price Books**.
    
    If you see unavailable fields, you have read-only permission. Search for price book data and view details. You can't modify, delete, or create price books. If you have mixed permission to access one module (via different roles), the higher-level access is granted. See your administrator if you require write access.
    
    For read-only access, the role stills need the functional permissions, either _Manage\_PriceBooks_ (for all price books globally) or _Manage\_Site\_PriceBooks_.
2. On the Price book page, click a price book link to select a price.
3. On the Site Assignments tab for the price book, select the site to which you want to assign the price book.
4. Click **Apply**.
    
    Assign a price book to more than one site at a time. And assign more than one price book to a site as long as the currencies are the same.

#### See Also

- [Assign a Price Book or Promotion to a Specific Store in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_assigning_a_pricebook_or_promotion_specific.htm&language=en_US)