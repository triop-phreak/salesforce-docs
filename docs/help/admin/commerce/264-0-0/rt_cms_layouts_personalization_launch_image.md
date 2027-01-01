---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c64bf2b6d3ed9cc2d2b1fd84a1883d00c58b7be871fa510c97ada5e0ff88562b
title: Configure a Launch Image
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_personalization_launch_image.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_personalization_launch_image.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4a8bb3240dae6e079a52aed4b2bc6b60fab6084a5db183ed33c61eb7a142ab01
description: Launch images appear on the screen immediately after the POS app loads. Configuring these images in the CMS provides a fresh look and feel without requiring a new build. Using CMS to configure the launch images lets you quickly update the look and feel of the application. You can keep the application current without the overhead of managing application updates.
products:
  - Commerce
release: "264"
---
# Configure a Launch Image

Launch images appear on the screen immediately after the POS app loads. Configuring these images in the CMS provides a fresh look and feel without requiring a new build. Using CMS to configure the launch images lets you quickly update the look and feel of the application. You can keep the application current without the overhead of managing application updates.

Previously, configuring Launch Images required that you upload files that adhered to a rigid naming convention. Managing these images in the CMS has been simplified and no longer requires that you adhere to a naming convention.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note The screen with a login CTA at launch time can't be replaced without a new build.

1. In CMS, go to **Layouts** | **Layout Templates** | **Launch Images**.
    
    ![The launch image dialog shows one of two default images. The shown default image depicts a children's party.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_personalization_launch_image.png)
2. Click the Plus icon to create launch images for the first time or to add new sizes OR click the Edit icon to edit existing launch images.
3. Click the Plus icon.
4. Click **SELECT FILES** and select the images on your computer.
5. (Optional) Drag the files into the desired order.
    
    ![The upload default images dialog, where you can drag files to a desired order, and then upload them.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_personalization_launch_images_default.png)
6. Click **UPLOAD**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)
    
    Important Images must be uploaded in JPG format.

## Troubleshooting

All image sizes must be updated when swapping launch images

If you do not create replacement images for all existing launch image sizes users can be served old images.

Consider this scenario:

- You have uploaded a 2048px x 2732px and a 1668px x 2224px size image
- Some time goes by and you update the 2048px x 2732px image

The above will result in users on 1668px x 2224px screens to still get the old image.