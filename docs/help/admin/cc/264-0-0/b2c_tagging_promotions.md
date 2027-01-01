---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ef4f5786fafb4ada5104969412c977c4cfc850c9d299507b1a95bdaed113c39a
title: Tag Promotions in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_tagging_promotions.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_tagging_promotions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5548befa9f64b003ed202820b6e8240fa73426e735e68f9b5720b3c885e5f8d0
description: Tags let you classify promotions into logical groups. Assign tags to multiple promotions, while each promotion can have multiple tags.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Tag Promotions in B2C Commerce

Tags let you classify promotions into logical groups. Assign tags to multiple promotions, while each promotion can have multiple tags.

Assign or unassign tags either individually or in bulk. When you delete tags that are no longer needed, all references to the tags are removed. Tags are searchable in the promotions list.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Tags assignments are site-specific, and are handled by the entity they’re exported or imported from, for example, promotions.

See [Creating a Promotion](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_a_promotion.htm&release=264.0.0&type=5 "To create product, shipping, and order promotions, the overall steps are the same, but with different rule specifications.").

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **Online Marketing** | **Promotions**.
    
    Promotion tags appear in the Tags column.
2. Select one or more promotions.
3. Click the **Set Tags** button.
4. On the window that opens, search for an existing tag, select a tag that appears, or enter a new tag name and click **OK**.
    
    To create multiple tags at the same time, separate them with a comma.
    
    The assigned tags appear in the Tags column.
5. To delete tags:
    1. Click **Manage Tags**.
    2. Search for the tags you want to delete.
    3. Click the trash can beside the tag.
        
        Removing a tag from a promotion doesn't delete the tag unless it isn't assigned to another promotion.

![Select Multiple Promotions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_example.png)

Select Multiple Promotions

If you select multiple promotions where each promotion has different existing tags, a tri-state checkbox appears.

Tags are assigned to promotions as follows:

 
| Promotion | Assigned tags |
| --- | --- |
| promo1 | A and B |
| promo2 | B and C |

1. Select both promotions, click **Set Tags**.
    
    Tags A and C have a dash in the checkbox, with B checked and D unchecked.
2. Uncheck B, check C and D, and leave A dashed.
3. Click **Apply**.
    
    Business Manager assigns the checked values, removes the unchecked values, and ignores the values with dashes.

Tags are now assigned to promotions as follows:

 
| Promotion | Assigned tags |
| --- | --- |
| promo1 | A, C, and D |
| promo2 | C and D |