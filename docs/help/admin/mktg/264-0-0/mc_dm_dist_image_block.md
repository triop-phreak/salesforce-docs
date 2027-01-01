---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 69c6eed16f74fd0ab762b50892c0931e206a9022360214e91755397db76b761d
title: Distributed Image Block
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_dist_image_block.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_dist_image_block.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9998cc6226fe578a3294e37e8bb5042a214277e8fae511882b611493919168b6
description: To help your Marketing Cloud Engagement business users personalize a message, they can choose their own image using the distributed image block and select the image to use in a message. Options include traditional images, offers, head shots, and more.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Distributed Image Block

To help your Marketing Cloud Engagement business users personalize a message, they can choose their own image using the distributed image block and select the image to use in a message. Options include traditional images, offers, head shots, and more.

Keep these design considerations in mind:

- Distributed Marketing only supports HTTPS images. Configure your custom hosting domain to serve up HTTPS secured links.
- Images default to scale-to-fit, centered in the block area. This setting can't be modified.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_note.png)
    
    Note There's a known issue where Outlook doesn't respect scale-to-fit and displays an image's true dimension.
- The first image in the block is the default image, which is used when the business user doesn’t specify a different image.
- Users who provide a custom image via a URL can define a custom redirect link URL. The redirect opens when the recipient clicks the image.
- If the admin enables this option, users can add images from their computer.

- **[Image Content Block Options](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_image_block_options.htm&release=264.0.0&type=5)**  
    Admins can set up an image library for users to choose from up to 12 images. Or, to add their own, they can use a URL or upload an image from their computer.
- **[Add a Distributed Marketing Image Block](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_add_dm_image_block.htm&release=264.0.0&type=5)**  
    Follow these steps to add the Distributed Marketing image block to Content Builder.
- **[Add a Distributed Marketing Image Block to an Email Template](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_use_dm_image_block.htm&release=264.0.0&type=5)**  
    Add a Distributed Marketing image block to an email template so that business users can choose the image used in the email. You can define up to 12 images per block area for business users to select from in the Image Library. At least one image must be defined. You can also let users add their own image using a URL or by uploading an image from their computer.