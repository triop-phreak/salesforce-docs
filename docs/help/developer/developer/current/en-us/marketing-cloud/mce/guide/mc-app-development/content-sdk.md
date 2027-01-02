---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 76a3e933216fb9a142ede3c59b06fe6a554c7c6e5198bb9a8b84f57d21f255ef
title: Extend Content Builder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-app-development/content-sdk.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/content-sdk.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: beffe0f10127366ebb99a3209e921e77156d658131c0feb30a4a9c3ebc5fa069
products:
  - Marketing Cloud Engagement
---
# Extend Content Builder

Content Builder includes native editors, called block widgets, used to create and edit the block's content. To give your users a customized editing experience within the Content Builder editor, you can develop custom block widgets with the Content Builder Block SDK. For example, instead of using the CKEditor WYSIWYG for HTML editing, you could use a different WYSIWYG, like QuillJS, by making a block widget for it.

Custom blocks are also available in the CloudPages Content Builder editor.

## What’s a Block?

A block is the simplest form of subcontent in the Content Builder asset model. A content block is a piece of HTML content that you can build using the Content Builder editor. You can build a content block individually or within a larger asset, like an email or a web page. Each content block has a type that determines what block widget to use. A block widget is a user interface used to create and edit the content of a block.

Use the block framework to create your own block widgets. ![A block widget in use in a block framework.](https://developer.salesforce.com/media/images/block_widget.png)

## How Does a Block Widget Work?

In its basic form, a block widget is an HTML page that the editor renders in the widgets section. Block widgets use cross-document messages to interact with the editor. To facilitate the communication with the editor, the Content Builder Block SDK exposes available interactions as simple Javascript methods.

You can host and serve the block widget as an HTML page from anywhere, then add it as an installed package component. When a user provisions the package, the editor shows the block icon as an available custom block. When the user drags the block icon onto the editor or edits a previously created content block of this type, the block widget’s HTML page opens in an iframe.

As the user interacts with the widget, its HTML page uses the SDK to update the content block in the app in real time.

## Related Items

- _Salesforce Help_: [Introduction to Content Builder](https://help.salesforce.com/articleView?id=mktg.mc_ceb_content_builder.htm)
- [Content Builder Block SDK on GitHub](https://github.com/salesforce-marketingcloud/blocksdk)
- [List Your App on AppExchange](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/list-app-appexchange.md)
