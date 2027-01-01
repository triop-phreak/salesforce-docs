---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ea23aa5d08d1924306e643b93399b886be10145e3e065483e9fad2a2679375c
title: Share Folders and Content
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_ceb_share_folders_and_content.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_ceb_share_folders_and_content.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9952037bcff6590d3146cce34642875a1a80175edf3dd4935d6dd25556734057
description: Learn how to share folders and content in Content Builder.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Share Folders and Content

Learn how to share folders and content in Content Builder.

## Share Guidelines

You can share folder items to other business units without moving them to a shared folder. The shared folder items appear in the local folder of the business unit with a shared icon.

- Sharing content blocks and files are controlled by the Content Builder > Assets > Share permission.
- Templates are controlled by the Email Studio > Content > Templates > Share permission.
- Emails are controlled by the Email Studio > Content > Emails > Share permission.

Share Limits

- You can only share content with 2,000 business units. To share to more than 2,000 business units, use share Across Enterprise if enabled, or duplicate the content and share the duplicates to separate groups. View [Content Builder Setup](https://help.salesforce.com/s/articleView?id=mktg.mc_ceb_administration.htm&release=264.0.0&type=5 "Access Content Builder setup from the Marketing Cloud Engagement toolbar by hovering over your username and selecting Setup, then searching for Content Builder Settings.").
- A shared folder can contain a maximum of 5,000 content items. If you require more, create subfolders and add more there.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_content_creation-264-0-0-production-enus/c72df6c9-19b1-4beb-9186-b42e61e7738b/images/icon_note.png)
    
    Note For Enterprise 1.0, shared emails can only be shared with the Edit Locally permission. To send the shared email, first create a local edit.
- A folder can contain up to 100 folders.

All Shared Content View

On the Shared tab, the All Shared Content view summarizes all content shared both to and from your business unit. This content includes content located within shared folders or content shared from the Content Builder grid using the Share action. To determine how a content item is shared, locate the sharing icon on the content item grid. If the arrow is to the left of the icon, the content was shared to your business unit. If the arrow is to the right of the icon, it was shared by your business unit to others. Hovering over the icon provides more information about how the content was shared.

## Create a Shared Subfolder

1. Right-click on the Shared Content folder or any other folder.
2. Select **Create Sub Folder**.
3. Name the folder.
4. Select the business units that can access all content created or moved in that folder.

All content in a shared folder is shared with the selected business units. New subfolders of a shared folder by default inherit the parent's business unit settings. A subfolder can only be shared to the same or a subset of business units that its parent was shared to.

## Share a Single Content Item

1. In the Content Builder grid, find the item you want to share.
2. Expand the dropdown menu by the item.
3. Select **Share**.
4. Select the business units that can access the item.
5. Choose the Edit Permissions for the recipient business units.
6. Click **Share**. The recipients can now access this content in the Shared with Us view in their business unit.

You can also access sharing settings from the banner in the item's Properties page, and in the save flow when creating blocks, templates, and emails.

## Share Multiple Content Items

1. In your Content Builder grid, select the items you want to share.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_content_creation-264-0-0-production-enus/c72df6c9-19b1-4beb-9186-b42e61e7738b/images/icon_note.png)
    
    Note Items shared to other business units can be bulk shared or unshared if they are in a shared folder.
2. Expand the Bulk Actions dropdown menu by the item.
3. Select **Share**.
4. Select the business units that can access your item.
5. Choose the Edit Permissions for the recipient business units.
6. Click **Share**. The recipients can now access this content in the Shared with Us view in their business unit.