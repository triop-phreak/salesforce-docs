---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 739288a26586d2ab1ca9006cddbdfc8236b4138b9cc766d4b60fca12e1f2237c
title: Availability Calculation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_availability_calculation.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_availability_calculation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab9161702d1070a98c824a8da773bd5d36d92cc92c0742d5e38d5dd4fee8f4f6
description: A product's availability determines whether shoppers can order it, whether it appears in storefront search results, and how it ranks by availability, using its available to sell (ATS) quantity as the input. Availability resolves differently for base products, variation products, bundles, and product sets, often recursively. If you use Salesforce Omnichannel Inventory, it calculates individual product availability and sends the data to B2C Commerce.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Availability Calculation

A product's availability determines whether shoppers can order it, whether it appears in storefront search results, and how it ranks by availability, using its available to sell (ATS) quantity as the input. Availability resolves differently for base products, variation products, bundles, and product sets, often recursively. If you use Salesforce Omnichannel Inventory, it calculates individual product availability and sends the data to B2C Commerce.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Omnichannel Inventory doesn’t perform availability model calculations for main, variation, bundle, and kit products. When integrated with Omnichannel Inventory, B2C Commerce handles those calculations using individual product availability data from Omnichannel Inventory.

Each product has a product record. If a product isn't orderable, it doesn't appear in search results. For search availability ranking, the product is ranked high or low based on its available to sell (ATS) value.

## Base Product and Variation Availability Calculation

- A base product can't be ordered. Its availability status is the availability of its variation products.
- A base product can have an inventory record, but that isn’t best practice. Instead, assign inventory records to its variation products, because customers can order them.
- If at least one of the variation products of a base product is orderable or in-stock, the base product is considered orderable or in-stock. If you’ve enabled the _Show Orderable Products Only_ search preference (site or product level), a base product can appear in search results but can't be ordered directly. Also, if you have sorting rules that sort by availability, whether a base product is orderable controls where it appears in the search results.
- if none of a base product’s variations appear in search results, the base product doesn't appear in them either.
- If a base product contains a bundle, determine availability in a recursive manner.
- A base product’s search availability ranking is based on the ATS of its variation products in the current search result. For example, if it represents at least one variation product with good availability, it’s ranked high.

## Product Bundle Availability Calculation

- Products in a bundle can have inventory records.
- If one item in the product bundle is unavailable, the entire bundle is unavailable.
- If a product bundle has an inventory record, Salesforce B2C Commerce uses the inventory record in the calculation of the availability of the product bundle.
- A bundle can have its own inventory record. Use the bundle inventory record to control availability of bundles independently from the availability of the bundled products. If bundle availability is "perpetual", You don't need a bundle inventory record.
    - If a bundle has its own inventory record and the _Use Bundle Inventory Only_ option isn't selected, this record and the records of the bundled products determine availability. Therefore, both the bundle and the bundled products must be available.
    - If a bundle has its own inventory record and the _Use Bundle Inventory Only_ option is selected in the inventory list, only the availability of the bundle is used to calculate availability. In this case, even if bundled products aren’t available, the bundle remains available. This strategy is useful if the inventory of the bundle and the individual products is tracked separately in your backend ordering or inventory system.
    - If a bundle has no inventory record and the _Use Bundle Inventory Only_ option isn't selected, only the records of bundled products are used to determine availability. For example, if a product bundle contains two products, one of which has 10 in stock, and the other of which has five in-stock and 10 on backorder, there are five bundles in stock and five on backorder. In this case, product bundles are unaffected by the _default in-stock_ setting of the site inventory list.
    - If a bundle has no inventory record and the _Use Bundle Inventory Only_ option is selected, the inventory list _default in-stock_ option defines whether the bundle is available. If this option is set, the bundle is always available, otherwise is it never available.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
        
        Note Use getAvailabilityModel().isInStock(). The `in-stock` flag has been deprecated.
- If a bundle contains other bundles or base products, availability is determined in a recursive manner.
- A bundle doesn't appear in search results if it isn't orderable.
- For search availability ranking, the bundle is ranked high or low based on the lowest ATS of all bundled products and the bundle itself (if bundle has a record).

## Product Set Availability Calculation

- A product set can't be ordered. Its availability status is the availability of the set products.
- If a product set has an inventory record, the record isn't used. A product set can't have an inventory record.
- If at least one of the set products is orderable or in-stock, a product set is 'orderable' or 'in-stock'.
- If a product set contains bundles or base products, availability is determined in a recursive manner
- If none of the set products that the product set represents in the current search result is orderable, a product set isn't shown in search results.
- For search availability ranking, the product set is ranked high or low based on the ATS of the set product it represents in the current search result. For example, if it represents at least one set product with good availability, it’s ranked high.