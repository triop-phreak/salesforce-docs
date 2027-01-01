---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 185c7f20dab537749b91ced1cf8c07a72f21c19919b68601558d1720851bdb0a
title: Removing Outdated Objects in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_removing_outdated_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_removing_outdated_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d7aafa0b21cb239516e5f53684a3b2ac8a02156874991db7bbcdc9e75902e1a
description: We recommend a DELETE feed to remove outdated objects from a B2C Commerce instance. A DELETE feed lists the objects to remove, and you import it in DELETE mode. This method works for all object types and keeps data that you enrich in Business Manager. Other methods depend on the object type and on whether you enrich backend data in Business Manager.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Removing Outdated Objects in B2C Commerce

We recommend a DELETE feed to remove outdated objects from a B2C Commerce instance. A DELETE feed lists the objects to remove, and you import it in DELETE mode. This method works for all object types and keeps data that you enrich in Business Manager. Other methods depend on the object type and on whether you enrich backend data in Business Manager.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

## Ways to Remove Outdated Objects

You can remove outdated B2C Commerce objects in these ways:

- **DELETE feed:** Create a feed that contains the objects you want to delete, and import it in DELETE mode. We recommend this method because it works for all object types and doesn't affect enriched data.
- **Element-level DELETE in the feed:** If your backend system can produce it, mark each object to remove with `mode="delete"` in the feed itself. Catalog, price book, inventory, store, promotion, coupon, customer, and custom object feeds support it. See [Import Modes in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_import_modes.htm&release=264.0.0&type=5 "The import mode defines how B2C Commerce interprets every object in an import feed. Import modes apply to all B2C Commerce schema import files.").
- **Delete in Business Manager:** Delete objects one at a time in Business Manager. Use this method only when you have a few objects to delete.

## Removing Catalog Objects

Most merchants import B2C Commerce product objects from a backend feed and then enrich them in Business Manager with URLs or other web-specific attributes. These merchants usually import in MERGE mode, which doesn’t delete objects. Products stay in the database until you delete them.

You can delete all catalog content before an import. In the catalog import in Business Manager, under Import Options, select **Delete all catalog content, e.g., products, categories, and recommendations, prior to the actual import**. This option is a high-performance way to empty a catalog. However, it also removes any attributes added in Business Manager, so use it only for catalogs without enriched data.

While the feed imports, the instance doesn't contain the full catalog. If the import fails, only the successfully imported data remains in your instance database. Don't use this option on production instances. On staging, it's useful in cases like these:

- You have different seasonal catalogs, and you want to replace all the products.
- You have multiple catalogs on staging. For example, you want to delete one catalog that only external vendors populate, and preserve a second custom storefront catalog. For the second catalog, run an UPDATE import to keep the changes already made on staging.

## Removing Custom Attribute Definitions

The B2C Commerce metadata import (System Type Extension Import) can remove attribute definitions and attribute groups that are no longer in your metadata file. To remove them, select **Delete existing attribute definitions and attribute groups not contained in the import file, including attribute definitions marked as "externally-defined"**.

#### See Also

- [Manually Run Import/Export in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_manually_running_import_export.htm&release=264.0.0&type=5 "Import and export individual files in Business Manager without a scheduled job, such as during development or for one-time loads.")
- [Automate Import/Export in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_automating_import_export.htm&release=264.0.0&type=5 "Automate recurring imports and exports in B2C Commerce with jobs that run import and export job steps on a schedule.")