---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 85f9ebb01771cb4af6dddfdc6e43af675eb39975b91b992cf2b50effb2d8eda4
title: Use Multiple GTINs for Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_modules_multiple_gtins.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_multiple_gtins.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56bac7696855026d1975e84f5bf255144ebf16d26aace18c2f41478c6259a629
description: Scan items that have the same product ID but different GTINs or UPC codes in the Retail Cloud Point of Sale (POS) app.
products:
  - Commerce
release: "264"
---
# Use Multiple GTINs for Products

Scan items that have the same product ID but different GTINs or UPC codes in the Retail Cloud Point of Sale (POS) app.

- Modern POS App build: 5.8.1 or later
- Platform Support: iPhone
- Offline Support: yes
- Technical Prerequisites:
    
    - Product Feed
        - Create a new column in your product feed file that will contain your product's GTIN values. Use a pipe delimiter for Multiple GTINs.
        - While you can use the original GTIN field, it's recommended to create a new field with a different name (for example MultipleGTIN) to prevent automatic mapping to GTIN.
    - Field Mappings: Create a new field mapping from your product feed column that contains GTINs to the MultipleGTINs field:
        - - Go to **Feeds > Field Mappings > Products in the CMS.**
            - If your column that contains your GTINs doesn't currently exist in the Source Fields column add it by clicking the blue **Add** icon.
            - Map your column that contains GTINs from Source Fields on the left to the **MultipleGTINs** field on the **Target Fields** column.
            - Select **Save**.

See the [Field Mappings](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_maps_field_maps.htm&release=264.0.0&type=5 "Set Field Mappings in Point of Sale to transform data from external sources into the format that Point of Sale uses. Field mappings use transformations and regular expressions. When you import data feeds, the field mappings ensure that your data is accurate and consistent. This consistency helps to streamline your retail operations.") article for complete details on field mappings.

The POS app supports products with multiple GTINs. Supporting multiple GTINs is useful if a product has many versions that are different but have the same price. For example, a magazine can have a single product ID with different GTINs for every version. This article outlines the configuration requirements in order to turn on the multiple GTINs feature.

1. In CMS, go to **Store Management > Store Settings > OMS > Advanced.**
2. Turn on **Treat Each Item As Separate Line Item**.
    
    Multipe GTIN support depends on this setting. After it’s turned on, each added cart item creates a separate line item, each having a quantity of one.
3. Save your changes.

The MultiGTINs concept allows store associates to scan items having the same product ID but different GTINs or UPC codes. The POSLog export provides the scanned GTIN value.

![The POS App showing different GTINs for the same product](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_modules_multiple_gtin_in_app.jpg)

An order is placed by scanning different GTINs corresponding to the same product. The NRF pos log captures the scanned GTIN corresponding to each line item.

![The NRF POS log file with the scanned GTIN for each line item](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_modules_pos_log_multiple_gtins.png)