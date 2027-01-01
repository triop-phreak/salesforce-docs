---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3bcbe5c6a241cb7e06876a605f7d12cbc5e79212a5f41cfa17a6c156d8c4f9c2
title: Enable Email Personalization with Distributed Marketing Content Blocks
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_use_content_blocks.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_use_content_blocks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce0109942dce0cff74fb9a77e8f5ea5d4a58b68e382b948d5f89ec0b799362d0
description: Use Distributed Marketing Content Blocks in Marketing Cloud Engagement to create sections of content for Distributed Marketing business users to personalize.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Enable Email Personalization with Distributed Marketing Content Blocks

Use Distributed Marketing Content Blocks in Marketing Cloud Engagement to create sections of content for Distributed Marketing business users to personalize.

You can drag Distributed Marketing content blocks onto any email canvas. And you can use them with any content block available in your Marketing Cloud Engagement account, allowing you to deliver dynamic highly relevant content.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_note.png)

Note Create one or more unique blocks in an email. Don’t copy blocks in the same email or you receive an error to remove duplicated blocks, even if you change the content in the block.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_important.png)

Important If the same email is used in multiple activities within a single journey, Distributed Marketing can’t provide unique personalization per message. To provide unique personalization, duplicate the email and use it in subsequent activities.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_note.png)

Note Customers can continue to use the legacy “introduction”, “conclusion”, and “greeting” text areas.

- **[Distributed Attachment Block](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_attachment_block.htm&release=264.0.0&type=5)**  
    To help your Marketing Cloud business users personalize a message, they can choose their own image using the distributed attachment block and select the attachments to use in a message.
- **[Distributed Image Block](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_dist_image_block.htm&release=264.0.0&type=5)**  
    To help your Marketing Cloud Engagement business users personalize a message, they can choose their own image using the distributed image block and select the image to use in a message. Options include traditional images, offers, head shots, and more.
- **[Distributed Plain Text Block](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_dist_text_block.htm&release=264.0.0&type=5)**  
    Give Marketing Cloud Engagement business users more flexibility when personalizing messages with the ability to enter plain text in a message. Use this text block to let users contextualize images and marketing content, create their own messages and personal notes, and more.
- **[Distributed Rich Text Block](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_formatted_text_general.htm&release=264.0.0&type=5)**  
    Give Marketing Cloud Engagement business users more flexibility when personalizing messages with the ability to enter formatted text in a message. Use this to let users contextualize images and marketing content, create their own messages and personal notes, and more.
- **[Distributed Phrases Block](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_dist_phrases_block.htm&release=264.0.0&type=5)**  
    Create a single template to reuse for similar emails with the new Phrases content block in Distributed Marketing.
- **[Distributed Multivariate Block](https://help.salesforce.com/s/articleView?id=mktg.distributed_multivariate_block.htm&release=264.0.0&type=5)**  
    Give Marketing Cloud Engagement business users the ability to interact with content variations using the multivariate content block. First, define a variable and up to 12 value options for the variable. Then, use the variable in your email AMPscript to define content variations, similar to dynamic content. Business users select from the options you define.
- **[Reference a Distributed Marketing Content Block](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_reference_content_block.htm&release=264.0.0&type=5)**  
    You can use Distributed Marketing content blocks as reference blocks. Reference blocks allow marketers to create a content block one time, and then use it again in multiple emails. When you change the content block, emails referencing that content block are automatically updated.

#### See Also

- [Personalization with AMPscript](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/programmatic-content-overview.html)
- [Add a Distributed Marketing Content Block Package](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_install_content_block_package.htm&release=264.0.0&type=5 "Follow these steps to create a Distributed Marketing Content Block package in Marketing Cloud Engagement. This package is where you can add the Distributed Marketing content blocks you want to use.")
- [Use Legacy Personalization](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_use_legacy.htm&release=264.0.0&type=5 "You can continue to use the legacy Introduction, Conclusion, and Greeting personalization options until End of Support is announced.")