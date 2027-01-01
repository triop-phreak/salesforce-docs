---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c0e8b238a1118255f39a3ed2bd3d2a249b0d6e223c21d61f3e3e42840b38558
title: Map Product Fields for B2C Commerce and POS Catalog Unification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_pos_map_product_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_pos_map_product_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d79795439154d1687c24588a9ec0f77c6dbe2de0eb0ca7d8834ce2e870cf782
description: To control how product data transfers during product feeds that support catalog unification, map B2C Commerce product fields to Point of Sale fields. Linking a site to a Merchant Locale Region (MLR) creates automatic field mappings between B2C Commerce and Point of Sale. You can edit some but not all default mappings.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Map Product Fields for B2C Commerce and POS Catalog Unification

To control how product data transfers during product feeds that support catalog unification, map B2C Commerce product fields to Point of Sale fields. Linking a site to a Merchant Locale Region (MLR) creates automatic field mappings between B2C Commerce and Point of Sale. You can edit some but not all default mappings.

**Important Considerations**

- Make sure that you map all required fields for Point of Sale, including Product ID, SKU, and GTIN (Global Trade Item Number).
- GTIN is for barcode scanning in physical stores and is typically different from Product ID or SKU.

1. Under the **Products** tab, go to the **Field Mappings** section.
2. Use the search and filter controls to find specific fields.
3. To modify a mapping:
    1. Click the pencil icon next to the field.
    2. Select one or more source fields from the dropdown.
    3. (Optional) To apply transformations such as uppercase, lowercase, or numeric formatting, click a mapped field pill.
        
        ![Screenshot of the Field Mappings interface showing mapped fields with transformation options.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_catalogs_unification_fieldMapping.png)
4. To map custom fields, scroll down to the CustomString fields (CustomString0 through CustomString12) and map them to your B2C Commerce custom attributes.
5. Save your changes.
    
    ![Screenshot showing CustomString fields mapped to B2C Commerce custom attributes.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_catalogs_unification_cusomStrings.png)

#### See Also

- [B2C Commerce and POS Catalog Unification](https://help.salesforce.com/s/articleView?id=cc.b2c_pos_catalog_unification.htm&release=264.0.0&type=5 "Use catalog unification to manage product data in B2C Commerce and automatically sync updates to Salesforce Point of Sale.")