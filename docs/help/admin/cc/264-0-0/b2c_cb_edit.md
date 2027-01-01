---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d66302248b18227042ae962689cec50cc2e6b9da7f951b2b497ab0fd20c7379c
title: Edit a Content Block in Page Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_cb_edit.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_cb_edit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c0dd49b46a61897d8dbb087171b0a0b0bd68e180a6afd3d788cde399ac279052
description: Edit a B2C Commerce content block from a page in Page Designer. A save applies everywhere you use the content block.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Edit a Content Block in Page Designer

Edit a B2C Commerce content block from a page in Page Designer. A save applies everywhere you use the content block.

To edit content blocks, your role includes the Manage\_All\_Libraries functional permission in the organization context, or Manage\_Site\_Library in the context of the site.

When you edit a content block, the changes take effect in every storefront location where the content block appears. Before editing a content block used in multiple locations, review its usage to understand the scope of the change. See [View Content Block Usage and References in Page Designer](https://help.salesforce.com/s/articleView?id=cc.b2c_cb_view_usage.htm&release=264.0.0&type=5 "See all the pages and B2C Commerce storefront regions where a content block is currently used. Reviewing usage helps you understand the impact of changes before editing or deleting a content block.").

This procedure opens the content block on a page. To edit it without opening a page, use [Content Block Editor](https://help.salesforce.com/s/articleView?id=cc.b2c_cb_editor.htm&release=264.0.0&type=5 "Create and edit a B2C Commerce content block on a focused canvas, without opening a page in Page Designer.").

1. In Page Designer, open a page containing the content block.
2. Select the content block.
    
    Content blocks appear with a purple highlight border and a special icon to distinguish them from regular components. The component settings show the content block's attributes and remind you that changes apply everywhere the content block is used.
3. Make your changes.
    
    Change component attributes such as text, images, and links; update styling properties such as padding, alignment, and colors; add or remove components; and rearrange the order of components within the layout.
4. Click **Save**.

Your changes apply to all storefront locations where the content block appears.