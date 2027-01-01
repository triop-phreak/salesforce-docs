---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4fef681a61150150043b6fed44ede68cd4373853bb76347e5b5a31e025b1331a
title: Products and Catalogs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_20_1_productscatalogs.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_20_1_productscatalogs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 47cfa858de62ffcf969615e888274303aaf4881b7958b935b08ba386dd452d27
description: Review the new B2C Commerce Products and Catalogs enhancements in the 20.1 release.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Products and Catalogs

Review the new B2C Commerce Products and Catalogs enhancements in the 20.1 release.

- **[Import Process Fix](https://help.salesforce.com/s/articleView?id=commerce.b2c_20_1_w6924999_import_porcess_fix_je.htm&release=264.0.0&type=5)**  
    The customer Merge/Update process no longer overrides the existing credentials attribute `<enable-flag>` to a false value. Previously, you explicitly set the `<enable-flag>` as true in the import XML for the customer to be enabled after import. The change to the XML file is no longer required.
- **[Copy Categories to Multiple Catalogs Now Supported](https://help.salesforce.com/s/articleView?id=commerce.b2c_20_1_w6696694_copy_categories_lb.htm&release=264.0.0&type=5)**  
    You can now copy a category to any catalog. Previously, you could only copy a category into the catalog where it originated.
- **[Merchants Can Assign Multiple Products to a Category](https://help.salesforce.com/s/articleView?id=commerce.b2c_20_1_w6934121_products_assigned_category_lb.htm&release=264.0.0&type=5)**  
    Merchants can assign more than products to a category. Previously, if a merchant used the Edit All option to assign more than ten products to a category, using Finish: Go to Batch Process, only the top ten products were assigned.
- **[variation-value Attribute Deprecated](https://help.salesforce.com/s/articleView?id=commerce.b2c_20_1_w6822443_variationvalue_attribute_je.htm&release=264.0.0&type=5)**  
    The variation-value attribute within the `<image-group>` element in the B2C commerce catalog import is deprecated. If your imported XML file has a `<variation-value>` attribute in the image-group element, a warning message is returned. The warning cautions that one or more image groups are specified using the deprecated <variation-value> attribute.