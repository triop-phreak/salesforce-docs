---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6adef1a4f27405f8ea2066aae5e13fb21cd27376adabd7e1606a2f370e5909ed
title: Use Images for Buttons in Omniscript
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_use_images_for_buttons_in_omniscript_19198.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_use_images_for_buttons_in_omniscript_19198.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf7f543e484695ccda8daf34ec9ba5448e67ad7071cb7d2a077c0d4c690b869c
description: Use images as buttons for both radio and multi-select options in Omniscript.
products:
  - Omnistudio
release: "264"
---
# Use Images for Buttons in Omniscript

Use images as buttons for both radio and multi-select options in Omniscript.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)

Note

Omniscripts and Flexcards support all image file types by default. If set, the lightning-file-upload `accept` attribute filters file types in the user's file browser. If set, the **Don't allow HTML uploads as attachments or document records** security setting disallows .svg image files. See [Lightning Web Component File Upload](https://developer.salesforce.com/docs/component-library/bundle/lightning-file-upload/documentation).

1. From the elements panel, drag the element for which you want to use an image to the canvas.
2. In the Properties panel, select **Image** from the Display Mode and Option Source dropdowns.
3. If needed, enter the properties of the image such as the width and height.
4. Click **Add Option**.
5. Complete the required fields, and select an existing image or upload a new one.
6. Save your changes.