---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 89543d70f5901234c50c8a64964eccb89ebdb5580932861f0305aaf3ddb69916
title: Add Media to Products and Categories
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_prod_cat_media_groups.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_prod_cat_media_groups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f46a80741126c39d13a6ab1a7905b2ab6b7356787dd167e7e14e6e84cc8b2fdf
description: To provide more information about your products and categories, add images, videos, and attachments. You can associate media to parent and variation products. You can also associate a banner image to your B2B store’s product category pages.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Add Media to Products and Categories

To provide more information about your products and categories, add images, videos, and attachments. You can associate media to parent and variation products. You can also associate a banner image to your B2B store’s product category pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

To display an external source on the product detail page, the URL must be added to the CSP Trusted Sites list.

1. In the navigation sidebar, select a store from the **Store** dropdown.
2. Select **Merchandising** | **Products**.
3. Select a product from the Product Workspace, and scroll to the Media tab.
4. To add images or videos to the product, complete the media fields.
    
    You can upload media directly, select them from your CMS workspace, or add them from hosting sites or cloud storage by using a URL. Only users assigned as workspace contributors can access the CMS workspace media.
    
    Drag and drop media to arrange them in the order in which you want them to appear on the product detail page.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)
    
    Note Aura stores don't support video content on the product detail page, even when connected to an Enhanced CMS workspace.
    
    ![Content Selector for product media](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_media.png)
5. Save your changes.
6. Associate a banner image with the category.
    
    1. From your store, select **Merchandising** | **Categories**, and select a category.
    2. Under Banner Image, click **Add Image** and add a banner image.
    
    When you design your store, you can set up your category page to display the banner image you've associated with the category by selecting Banner Image in the Image URL or Expression property for the Banner component.

Stores based on the LWR platform created in orgs provisioned with Commerce in Summer ’23 or later have a public channel to an enhanced CMS workspace. To allow those stores to also access media stored in a non-enhanced workspace, add the store's public channel to the non-enhanced workspace. See [Add a Channel to a CMS Workspace](https://help.salesforce.com/s/articleView?id=xcloud.cms_channel_add.htm&type=5&language=en_US).

#### See Also

- [Guidelines for Adding Product Images to a B2B Commerce Store](https://help.salesforce.com/s/articleView?id=commerce.comm_prod_cat_image_types.htm&release=264.0.0&type=5 "Enhance the visual appeal and user experience in your store with product images. Showcase alternate views, list images, banners, and tiles to help customers better understand and engage with your products.")
- [Guidelines for Adding Product Videos to a B2B Commerce Store](https://help.salesforce.com/s/articleView?id=commerce.comm_video_guidelines.htm&release=264.0.0&type=5 "Integrate videos into the product gallery to enhance your store and provide a richer shopping experience.")