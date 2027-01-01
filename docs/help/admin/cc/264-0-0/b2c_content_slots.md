---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2bc6ed8b8d189ae259e5869299e7df28f06cfacc1c687028ee4198b50c3204d9
title: Content Slots in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_content_slots.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_content_slots.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 310645c5d70be4b650dee7f08bd0d74dd131b1490d09d0109cc5905cca970a6b
description: You can embed a content slot in any part of your storefront site, to show products, categories, content assets, or static HTML based on a schedule. A content asset can be a flash graphic, product carousel, product search result set, or marketing graphic. Use Business Manager to create and schedule a slot configuration, instead of changing storefront code.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Content Slots in B2C Commerce

You can embed a content slot in any part of your storefront site, to show products, categories, content assets, or static HTML based on a schedule. A content asset can be a flash graphic, product carousel, product search result set, or marketing graphic. Use Business Manager to create and schedule a slot configuration, instead of changing storefront code.

We’ve developed the [B2C Commerce Platform Adoption Playbook: Content Slots](https://resources.docs.salesforce.com/rel1/doc/en-us/static/pdf/Commerce_Cloud_Content_Slots_Platform_Adoption_Playbook.pdf), which walks you through the basics of how to use content slots for promotional and personalized messaging on your site.

If you know where you want to add content in the storefront, use the Storefront toolkit [Content Information Tool](https://help.salesforce.com/s/articleView?id=cc.b2c_using_the_content_information_tool.htm&release=264.0.0&type=5 "Determine the source of content assets in the B2C Commerce storefront and get a link to edit the content.") to identify content slots in the storefront. If you select the content information tool in the toolkit and hover over the area where you want to add content, if there’s a content slot you see an `Edit Content` link. Clicking the link opens the correct content slot.

You create a slot configuration that specifies the content to show, the schedule when it appears, and any rules for choosing what content appears in the content slot.

## Slotting Rules

Salesforce B2C Commerce slotting rules specify what content appears at any given time within a slot type. Use promotion or customer group rules to determine the content shown in the slot.

For a category slot: "Boat Shoes: They Look Good All Four Seasons", you might want to show different products based on the season for a specific (men's) category. The default content is to show the top selling product (boat shoes). You might want to create the following slot configurations for the top slot on the category landing page.

    
| Name | Start Date | End Date | Content | Template |
| --- | --- | --- | --- | --- |
| Default Teasers | 10/1/2013 | 5/1/2014 | Product: S177809 | slot/render\_productl.isml |
| Summer Teasers | 6/1/2014 | 8/30/2014 | Product: S1996574, S2049054, S2126724 | slot/render\_product.isml |
| Fall Teasers | 10/1/2014 | 11/30/2014 | Product: S2394357, S2409634, S2409633 | slot/render\_product.isml |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Content slots are site-specific. B2C Commerce supports _time_ and _customer group_ rules.

## Related Links

[Working with Slot Configurations](https://help.salesforce.com/s/articleView?id=cc.b2c_working_with_slot_configurations.htm&release=264.0.0&type=5 "Two types of users participate in content slot development and implementation in Salesforce B2C Commerce: Merchants and Web Template developers.")