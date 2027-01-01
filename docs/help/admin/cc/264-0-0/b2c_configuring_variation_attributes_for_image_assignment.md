---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 82c9c8c806fac639194d3dc0387bdecc42e859a21dd86efd6fbce5f50bf3dfa9
title: Configure Catalog Image Settings in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_configuring_variation_attributes_for_image_assignment.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_variation_attributes_for_image_assignment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8774a4259a31611df0a57c9b7e996cec861a308dbbcc599eaa8c45c97680c0cb
description: In B2C Commerce, configure catalog image settings only when the settings created with the catalog are not the ones you want or if you want to add a catalog-level variation attribute. Default alt text and title fill in only when an image has none of its own, so you don't have to change them before you assign images.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Configure Catalog Image Settings in B2C Commerce

In B2C Commerce, configure catalog image settings only when the settings created with the catalog are not the ones you want or if you want to add a catalog-level variation attribute. Default alt text and title fill in only when an image has none of its own, so you don't have to change them before you assign images.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

A new B2C Commerce catalog has an internal image location, the default view types, and a default alt text and title. For the full defaults, see [Image Management Basics](https://help.salesforce.com/s/articleView?id=cc.b2c_image_management.htm&release=264.0.0&type=5).

You can save these settings before any product exists.

B2C Commerce catalog image settings support multiple variation attributes. The settings enable you to specify images for combinations of variation attributes, for example color (red, green, blue) and fabric (leather, textile) for all new products.

When you set a catalog variation attribute, such as color, Image Manager shows the base product and a level for each value, such as the colors.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Products and Catalogs** | **Catalogs**. Click **Edit** for the catalog you want, and then click the **Image Settings** tab.
2. Specify these values:
    
    - Image Location. Choose Internal or External. For internal images, specify the base path, for example, `/your/special/images/`, which points to a folder in the catalog image directory. A base path of "/" is the root of the catalog image directory. For External, the HTTP URL is required and the HTTPS URL is a separate field. See [Image Management in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_image_management.htm&release=264.0.0&type=5 "In B2C Commerce, use images on your storefront to enhance the customer buying experience. Use the B2C Commerce Image Management System to assign images to products, product variations, and variation attributes.") for how those locations and paths work.
    - View Types. Enter the view type names. See [Image View Types and Variants in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_understanding_view_types.htm&release=264.0.0&type=5 "Use B2C Commerce view types to group product images by usage context, such as large, medium, small, and swatch, and assign different images to each product variation.") for the default view types large, medium, small, and swatch. To add a view type, click **Add View Type**. Provide a value, and click **Apply**. To remove a view type, clear a view type field, and click **Apply**. View types must be unique per catalog.
    - Variation Attribute ID. Before you enter an ID, make sure the attribute is already defined on the base product's Variations tab. For steps, see [Assign Images to Products in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_managing_images.htm&release=264.0.0&type=5 "In B2C Commerce, attach an image to a product so the storefront can show it. Assign images on the base product, and a variation product uses those images."). Enter the ID of a variation attribute, such as `color`. The Image Manager window uses this attribute as the default way to group images. For example, if you enter `color`, the first level of the tree shows the color values available for the product. If you leave this setting blank, `${variationvalue}` is replaced with an empty string. This also happens if the image group has no variation value, or if the attribute or its value can't be found.
    - Default Image Alt. Enter the default alternative image text. Enter words, any of the markers `${productname}`, `${variationvalue}`, and `${viewtype}`, or words and markers together.
    - Default Image Title. Enter the default image title. Enter words, any of the markers `${productname}` and `${variationvalue}`, or words and markers together.
3. To save your changes, click **Apply**.

See Also

- [Image Management in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_image_management.htm&release=264.0.0&type=5 "In B2C Commerce, use images on your storefront to enhance the customer buying experience. Use the B2C Commerce Image Management System to assign images to products, product variations, and variation attributes.")
- [Image View Types and Variants in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_understanding_view_types.htm&release=264.0.0&type=5 "Use B2C Commerce view types to group product images by usage context, such as large, medium, small, and swatch, and assign different images to each product variation.")
- [Image Alt Text and Title Annotations in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_annotating_images.htm&release=264.0.0&type=5 "B2C Commerce lets you annotate each image assignment with a combination of relative image path, view type or B2C Commerce variation product, and a localizable alt description and image title. Set those values on one image, or set a catalog pattern that fills them in.")