---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 31f285580888f14fa4a58bad2a7e1f6dfeaac92404086fd4627f752c76d3d354
title: Add Content to a Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_ceb_add_content_to_a_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_ceb_add_content_to_a_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 528156d28454f5248adfc4533a193d4a528640baef3b7e383190dbbf8930a53c
description: Use one or more options to add content in Content Builder to display in the email.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Add Content to a Template

Use one or more options to add content in Content Builder to display in the email.

1. Drag one or more blocks from the Blocks tab to create content in your template, and follow the instructions according to the type of block selected.
2. To select existing content to add to your template, select **Content**. You can also search to find saved content and drag the content directly from search.
3. To drag a grouping of blocks to the canvas, select **Layouts**.
4. To set or change template styles, select **Design**. You can also lock and unlock features to restrict edit access to certain style elements in your template. See [Lock a Content Area](https://help.salesforce.com/s/articleView?id=mktg.mc_ceb_lock_a_content_area.htm&release=264.0.0&type=5 "Follow these steps to lock content areas in Content Builder. This feature allows you to add content to a template and then lock the content. You cannot change that content when using that template to create an email.").
5. Duplicate, edit, nest, or delete blocks with the Tree View.
    
    In the Tree View, you can see and edit the email structure without scrolling the preview or dragging blocks. The Tree View is optimized for screen reader and keyboard navigation.
6. To insert more content areas in your template, follow these steps:
    
    You can place a content box anywhere a table can be placed. If you're using HTML tables, you can include one content box per tag.
    
    1. Click **Code View**.
    2. Place your cursor in the HTML code at the location where you want the content area to appear in the template.
    3. Click **Insert Code Snippet**.
    4. Click **Content Area**.
    5. Place the content area between the open and close body tag. To size and format the content box you’ve created, add formatting tags.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_content_creation-264-0-0-production-enus/c72df6c9-19b1-4beb-9186-b42e61e7738b/images/icon_note.png)
    
    Note When you edit a template, the edits don’t automatically affect emails already created from that template. Deleting a template doesn't delete the emails created from that template.
7. To view the full HTML, click **Code View**.
    
    The full HTML of the email displays in a view-only pane on the left. A lock icon indicates that you can’t edit the HTML.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_content_creation-264-0-0-production-enus/c72df6c9-19b1-4beb-9186-b42e61e7738b/images/icon_note.png)
    
    Note When editing template HTML, a new option at the bottom of the HTML editor lets you toggle to the full view of the HTML. You can’t edit HTML in this view, and block HTML is highlighted.

- **[Complete Create Template Fields](https://help.salesforce.com/s/articleView?id=mktg.mc_ceb_complete_create_template_fields.htm&release=264.0.0&type=5)**  
    Follow these steps to complete the field information and steps when creating a template in Content Builder.
- **[Lock a Content Area](https://help.salesforce.com/s/articleView?id=mktg.mc_ceb_lock_a_content_area.htm&release=264.0.0&type=5)**  
    Follow these steps to lock content areas in Content Builder. This feature allows you to add content to a template and then lock the content. You cannot change that content when using that template to create an email.
- **[Modify the Content Area Properties](https://help.salesforce.com/s/articleView?id=mktg.mc_ceb_modify_content_area_properties.htm&release=264.0.0&type=5)**  
    Follow these steps modify the content properties in Content Builder. Limit the number of blocks added to a content area. You can also specify the types of blocks added to a content area or change the default message displayed for a content block.