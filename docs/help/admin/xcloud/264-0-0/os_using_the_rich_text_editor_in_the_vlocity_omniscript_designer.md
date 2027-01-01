---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 80c634eeb4e8844297b3c291c04feca0fb9235e74836f8726107659f41dc6bdb
title: Using the Rich Text Editor in the Vlocity Omniscript Designer (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_using_the_rich_text_editor_in_the_vlocity_omniscript_designer.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_using_the_rich_text_editor_in_the_vlocity_omniscript_designer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f99fb998d34f3ebb0af8cb54f925bb68117e4a1653172b31d077ec595cb2368
description: For the managed package runtime, the Text Block and horizontal mode Instructions use a Rich Text Editor to display HTML in an Omniscript.
products:
  - Omnistudio
release: "264"
---
# Using the Rich Text Editor in the Vlocity Omniscript Designer (Managed Package)

For the managed package runtime, the Text Block and horizontal mode Instructions use a Rich Text Editor to display HTML in an Omniscript.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

In addition to standard Rich Text Editor features, you can:

- Upload files and images to Salesforce Documents (up to 1 MB). Files upload to the public Document Uploads folder and are set to Externally Available.
- Link to files and images from Documents.
- Insert Smart Links to Salesforce Knowledge articles.
- Reference data JSON using merge fields.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note

Omniscripts and Flexcards support all image file types by default. If set, the lightning-file-upload `accept` attribute filters file types in the user's file browser. If set, the **Don't allow HTML uploads as attachments or document records** security setting disallows .svg image files. See [Lightning Web Component File Upload](https://developer.salesforce.com/docs/component-library/bundle/lightning-file-upload/documentation).

The following Text Block example contains an Image, two merge fields, and a URL.

![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/os_text_block.png)

To use the Rich Text Editor, drag a Text Block element into the Omniscript structure. Additionally, you can use it in the Step properties to edit the Instruction text in horizontal mode.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note

For the Text Block properties, the Write HTML of Text Block to Data JSON checkbox is deprecated. This feature only applies to Angular Omniscripts.