---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 501ded4155387a5e4d0ae5cb3a8502abc62ba1571c1f38dbc3e1bbadf247f29a
title: Delete a Content Block
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_cb_delete.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_cb_delete.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ea8290755d9b7d2e77285dc30d0d3f4889638536fcde8abe6abc9483a26da940
description: Permanently delete a content block from the Content Blocks module. Before you delete it, review its usage and confirm that no active B2C Commerce storefront page or region uses it.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Delete a Content Block

Permanently delete a content block from the Content Blocks module. Before you delete it, review its usage and confirm that no active B2C Commerce storefront page or region uses it.

To delete content blocks, your role includes the Manage\_All\_Libraries functional permission in the organization context, or Manage\_Site\_Library in the context of the site.

You can remove a content block from individual pages or delete it permanently. If pages or regions still reference a deleted content block, those areas show empty content. Review usage before deleting to identify active references. See [View Content Block Usage and References in Page Designer](https://help.salesforce.com/s/articleView?id=cc.b2c_cb_view_usage.htm&release=264.0.0&type=5 "See all the pages and B2C Commerce storefront regions where a content block is currently used. Reviewing usage helps you understand the impact of changes before editing or deleting a content block.").

Select an action:

- To remove a content block from individual pages without deleting it, see [Remove a Content Block from a Page in Page Designer](https://help.salesforce.com/s/articleView?id=cc.b2c_cb_remove_from_page.htm&release=264.0.0&type=5 "Remove a content block from a single B2C Commerce Page Designer page without deleting it or affecting other pages that use it. The block stays available in the Content Blocks menu and module for reuse elsewhere.").
- To delete one or more content blocks from the Content Blocks list with a bulk action, follow the steps in this topic.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **site** | **Content** | **Content Blocks**.
2. Select one or more content blocks that you want to delete.
3. Select **Delete** from the bulk actions.
4. In the confirmation dialog, review the usage summary and click **Delete** to confirm.
    
    If the content block has active references, the dialog warns you that deleting it removes the content from those storefront locations.
    
    The system permanently deletes the content block and removes it from all storefront locations.