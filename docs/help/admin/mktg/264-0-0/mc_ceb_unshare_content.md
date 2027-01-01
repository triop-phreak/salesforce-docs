---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0c1c56bbe3beeaaa1b765c329e30d8bcec62629eb826d713d8265411ef551caf
title: Unshare Folders and Content
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_ceb_unshare_content.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_ceb_unshare_content.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f46104359d2477e29e5fb46e9d376ed72266d4685c82742ebe5393af6b20021
description: Unshare content from all and select business units in Content Builder.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Unshare Folders and Content

Unshare content from all and select business units in Content Builder.

## Unshare Content from All Business Units

- You can't move a folder from the Shared tree to the Local tree and vice versa. Instead, create a destination folder, then move the folder content to the destination folder.
- To unshare content from a shared folder, move the content to a folder owned by your business unit in the Local tab.
- You cannot unshare a parent folder from a business unit that has access to one or more of its subfolders. To unshare a hierarchy of folders from a business unit, start with the subfolders and unshare up through the folder tree.
- You cannot unshare a folder from a business unit that owns content in that folder. Move or remove the content from the business unit you want to unshare.
- Always share a folder to at least one business unit in addition to the enterprise business unit. Removing access to all business units results in an error.
- If an email is shared with Edit Locally permissions, then unshared, , the local edits are deleted from all business units who created local edits from the shared email. To prevent this, a recipient can duplicate the original shared email or the local copy before the original is unshared.
- Recipient business units cannot use the ContentBlockByName AMPscript function to reference content shared manually outside of a shared folder, as its folder path is not available. To reference this content, use the ContentBlockByKey or ContentBlockByID functions.

1. Locate the item in the Local tab.
2. Select the actions drop-down by the item.
3. Select **My Business Unit**.
4. Click **Save**.

## Unshare Content from Specific Business Units

1. Locate the item in the Local tab.
2. Select the actions drop-down by the item.
3. Select **My Business Unit**.
4. Click **Save**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_content_creation-264-0-0-production-enus/c72df6c9-19b1-4beb-9186-b42e61e7738b/images/icon_note.png)
    
    Note If an email is shared with Edit Locally permissions, then unshared, the local edits are deleted from all business units who created local edits from the shared email. To prevent this, a recipient can duplicate original shared email or the local copy before the original is unshared. The duplicate should be stored in a local folder instead of a shared folder.