---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af275119b85fd8077fe3b036bb63948e903b6048055d7c89c9625a14f392fc6b
title: Enable Lightning Rich Text Editor in Omniscripts and Flexcards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_enable_lightning_rich_text_editor.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_enable_lightning_rich_text_editor.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aef1bda44cfbb6378a134a5ffea08594e14a09f2d3ce1a652b5852f3286f2331
description: Omnistudio uses the TinyMCE editor by default in both Omniscripts and Flexcards. You can switch to Lightning Rich Text Editor, if needed.
products:
  - Omnistudio
release: "264"
---
# Enable Lightning Rich Text Editor in Omniscripts and Flexcards

Omnistudio uses the TinyMCE editor by default in both Omniscripts and Flexcards. You can switch to Lightning Rich Text Editor, if needed.

Review the differences between the TinyMCE editor and Lightning Rich Text Editor to see which one suits your needs. See [Differences Between Lightning and TinyMCE Rich Text Editors](https://help.salesforce.com/s/articleView?id=xcloud.os_differences_between_lightning_and_tinymce_rich_text_editors.htm&release=264.0.0&type=5 "Omnistudio integrates the TinyMCE editor in the standard designer and managed package designer. However, you can switch to Lightning Rich Text Editor, if needed. Review the key differences between these editors. Before implementing any use cases with the Lighting Rich Text Editor, contact Salesforce Customer Support.").

1. From Setup, find and select **Omni Interaction Configuration**.
2. Click New **Omni Interaction Configuration** and add these values to the fields:
    1. Label: EnableLightningRTE
    2. Name: EnableLightningRTE
    3. Value: true
3. Test your Omniscript by creating a new version to see if it works as expected with Lightning Rich Text Editor.