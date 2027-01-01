---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 695394ee59d2dd6ec6effa7a28aca8280ac37df26fceb8f899a67e54a5a4ae33
title: Image View Types and Variants in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_understanding_view_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_understanding_view_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3646bc2f253057233a00b771a09dbeff923bbbf3c86215bfe439fc8fd408d87
description: Use B2C Commerce view types to group product images by usage context, such as large, medium, small, and swatch, and assign different images to each product variation.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Image View Types and Variants in B2C Commerce

Use B2C Commerce view types to group product images by usage context, such as large, medium, small, and swatch, and assign different images to each product variation.

An image variant is the image for one variation value, such as red, inside that view type.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

When you create a new catalog (via the Business Manager or import), the catalog automatically contains the following default view types:

 
| viewtype | Description |
| --- | --- |
| large | Large images shown on the storefront's product detail page |
| medium | Small images shown on the storefront's search result page |
| small | Very small images used to hover over to show the related detail image. |
| swatch | Images used to differentiate variation products, for example, based on the variation attribute "color" (Swatches are based on variation products.) |

You can add other view types, for example, Hi-res or Other. Those names are examples, and they are not default view types. See [Configure Catalog Image Settings in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_variation_attributes_for_image_assignment.htm&release=264.0.0&type=5 "In B2C Commerce, configure catalog image settings only when the settings created with the catalog are not the ones you want or if you want to add a catalog-level variation attribute. Default alt text and title fill in only when an image has none of its own, so you don't have to change them before you assign images.").

## View Type Rules in B2C Commerce

- A view type is an ID, with an optional name.
- View types must be unique per catalog.
- You must have at least one view type to be able to assign images.
- You can assign multiple view types to an image.
- Multiple images assigned to a view type form a stack. The first image in the stack is assigned the virtual index number 0; the second is assigned the virtual index number 1, and so on.
    
    - You can't explicitly set an index number.
    - You can't place an unassigned index number between assigned index numbers.
    
    To establish a relationship between different view types, order the view type image stacks. With this approach, related images have the same position (index number) within the stack. For example, _small_ for hover help and _large_ for the product detail page, represent the same picture but are sized differently.
- Use only the view types needed for each product.

## Image Variants in a View Type

You can represent each B2C Commerce product with multiple images per view type.

Define variation attributes for a base product in [Assign Images to Products in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_managing_images.htm&release=264.0.0&type=5 "In B2C Commerce, attach an image to a product so the storefront can show it. Assign images on the base product, and a variation product uses those images."). Define catalog image settings in [Configure Catalog Image Settings in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_variation_attributes_for_image_assignment.htm&release=264.0.0&type=5 "In B2C Commerce, configure catalog image settings only when the settings created with the catalog are not the ones you want or if you want to add a catalog-level variation attribute. Default alt text and title fill in only when an image has none of its own, so you don't have to change them before you assign images.").

Use the product variation attribute value to identify the images for a variation product. For example, use "red" to identify the images of the "red" variation product.

You can use any number of variation attributes, such as color, size, and length. Each attribute adds a level to the image hierarchy, and each combination of values, such as black, size 6, and short jeans, gets its own set of images for the large, medium, small, and swatch view types. You don't need to assign an image for every view type. For example, you can assign only a large image to black, size 6, short jeans.

The attribute order must be the same for every value at the first level. For example, you can't specify an image by color + size + length for black and by color + length + size for red.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note You can assign images only to the base product, not to the variation product itself. The variation instance can retrieve images. Salesforce B2C Commerce automatically searches for the matching product variation attribute value. For example, search using the color code.

## See Also

- [Configure Catalog Image Settings in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_variation_attributes_for_image_assignment.htm&release=264.0.0&type=5 "In B2C Commerce, configure catalog image settings only when the settings created with the catalog are not the ones you want or if you want to add a catalog-level variation attribute. Default alt text and title fill in only when an image has none of its own, so you don't have to change them before you assign images.")
- [Assign Images to Products in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_managing_images.htm&release=264.0.0&type=5 "In B2C Commerce, attach an image to a product so the storefront can show it. Assign images on the base product, and a variation product uses those images.")
- [Image Alt Text and Title Annotations in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_annotating_images.htm&release=264.0.0&type=5 "B2C Commerce lets you annotate each image assignment with a combination of relative image path, view type or B2C Commerce variation product, and a localizable alt description and image title. Set those values on one image, or set a catalog pattern that fills them in.")