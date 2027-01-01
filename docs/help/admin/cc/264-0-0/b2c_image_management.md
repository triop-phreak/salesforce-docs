---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9fb8d4df971f3ec01c9dab29aeff30dc3fc19ab7d8f4086d56e36f1128178def
title: Image Management in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_image_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_image_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5358d28bf37afb5f6b15e6fa383e7e39e4002e0ccdd6053d4614cb0912cbcefe
description: In B2C Commerce, use images on your storefront to enhance the customer buying experience. Use the B2C Commerce Image Management System to assign images to products, product variations, and variation attributes.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Image Management in B2C Commerce

In B2C Commerce, use images on your storefront to enhance the customer buying experience. Use the B2C Commerce Image Management System to assign images to products, product variations, and variation attributes.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

## Image Management Basics

**B2C Commerce Image Terms**

B2C Commerce image management terms:

- A variation attribute is a property such as color or size.
- A standard product has no variations. You assign images to it directly.
- A view type names where the storefront uses an image, such as large on the product page or swatch for the color chip. An image variant is the image for one variation value inside a view type.
- An internal image is a file stored with the catalog. An external image is a path on another host.
- An annotation is the alt text and image title stored with an image assignment. Alt text describes the image.
- The image title is the title for that assignment.

For additional information, see [Product Variations](https://help.salesforce.com/s/articleView?id=cc.b2c_product_variations.htm&release=264.0.0&type=5 "Most products are available in a variation of sizes or colors. B2C Commerce represents all variations as a single product, called a base product.").

The Image Management System supports:

- More than one image for a product, including a different image for each variation value, such as red or size 6
- Image annotation with alt text and image title
- Images located both within B2C Commerce and externally

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note You assign each image to a product. B2C Commerce does not choose an image from the file name.

## B2C Commerce Image Limitations

- Product images must be 10 MB or smaller. Otherwise, Business Manager returns an error.
- If the image JSON created for product images exceeds the 10 MB limit, Business Manager returns an exception error.
- Don't use special characters, such as ü, in an image file name. Import and export can fail.
- A product image path can be up to 1800 characters, and the full image URL can be up to 2056 characters.

## B2C Commerce Image Location and Path

B2C Commerce stores the catalog image location and the product file path separately.

- B2C Commerce stores the image location with the catalog.
- B2C Commerce stores the product file path with the product, such as bar/your\_image.gif. Do not include the host in that path.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d236178e143">System</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d236178e146">URL Address</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="System" class="slds-cell-wrap" style="vertical-align:top;" headers="d236178e143 ">Internal</td>

            <td data-label="URL Address" class="slds-cell-wrap" style="vertical-align:top;" headers="d236178e146 ">B2C Commerce knows the first part of the URL (server address, other URL
              parts). You specify a base image path, for example, "/images/foo/".</td>

          </tr>
          <tr class="">
            <td data-label="System" class="slds-cell-wrap" style="vertical-align:top;" headers="d236178e143 ">External</td>

            <td data-label="URL Address" class="slds-cell-wrap" style="vertical-align:top;" headers="d236178e146 ">
              <p>You provide the first part of the URL. Specify an http URL or an https URL
                (protocol, server address, other URL parts). For example:</p>
              <p><code>http url = "http://www.yourimagelocation.com/foobar/"</code></p>
              <p style="margin-bottom:0;"><code>https url = "https://yoursecureimagelocation.com/foo/bar/"</code></p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Storefront code builds the full image URL from the catalog location and the product file path. The Script API class dw.content.MediaFile does that. See [URLUtils](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URLUtils.html) and [MediaFile](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MediaFile.html).

- **[Assign Images to Products in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_managing_images.htm&release=264.0.0&type=5)**  
    In B2C Commerce, attach an image to a product so the storefront can show it. Assign images on the base product, and a variation product uses those images.
- **[Configure Catalog Image Settings in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_variation_attributes_for_image_assignment.htm&release=264.0.0&type=5)**  
    In B2C Commerce, configure catalog image settings only when the settings created with the catalog are not the ones you want or if you want to add a catalog-level variation attribute. Default alt text and title fill in only when an image has none of its own, so you don't have to change them before you assign images.
- **[Image View Types and Variants in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_understanding_view_types.htm&release=264.0.0&type=5)**  
    Use B2C Commerce view types to group product images by usage context, such as large, medium, small, and swatch, and assign different images to each product variation.
- **[Swatch Images for B2C Commerce Variation Products](https://help.salesforce.com/s/articleView?id=cc.b2c_working_with_swatches.htm&release=264.0.0&type=5)**  
    A swatch image shows the key difference between B2C Commerce variation products, such as color or fabric. Keep the swatch view type on the catalog, and assign one swatch image on the base product.
- **[Image Alt Text and Title Annotations in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_annotating_images.htm&release=264.0.0&type=5)**  
    B2C Commerce lets you annotate each image assignment with a combination of relative image path, view type or B2C Commerce variation product, and a localizable alt description and image title. Set those values on one image, or set a catalog pattern that fills them in.
- **[Image Storage Locations in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_demandware_image_storage.htm&release=264.0.0&type=5)**  
    B2C Commerce stores images in three static content locations, depending on image type.
- **[B2C Commerce Dynamic Imaging Service](https://help.salesforce.com/s/articleView?id=cc.b2c_image_transformation_service.htm&release=264.0.0&type=5)**  
    Use the B2C Commerce Dynamic Imaging Service when storefront code requests a specific image size, crop, or format, and assign the source image in Business Manager. Transformation details are in the B2C Commerce developer guide.