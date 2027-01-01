---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aaed7fb36efc29ddfaee2c95abad43dd1704be4a7805ec7119e644c719210157
title: Use Images for Buttons in Omniscript (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_use_images_for_buttons_in_omniscript.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_use_images_for_buttons_in_omniscript.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 55d3b8cb3ac3a438fde4ffa5ec45bb4aa468678000630eb15e322b1079597227
description: For the managed package runtime, use images as buttons for both radio and multi-select options in Omniscript.
products:
  - Omnistudio
release: "264"
---
# Use Images for Buttons in Omniscript (Managed Package)

For the managed package runtime, use images as buttons for both radio and multi-select options in Omniscript.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note

Omniscripts and Flexcards support all image file types by default. If set, the lightning-file-upload `accept` attribute filters file types in the user's file browser. If set, the **Don't allow HTML uploads as attachments or document records** security setting disallows .svg image files. See [Lightning Web Component File Upload](https://developer.salesforce.com/docs/component-library/bundle/lightning-file-upload/documentation).

1. From the Omniscript list view, select an Omniscript to edit.
2. Select the element for which you want to use an image.
3. In the Properties panel, select **Image** from the Display Mode and Option Source dropdowns.
4. If needed, enter the properties of the image such as the width and height.
5. Click **\+ Add new Option**.
6. Enter a value and a label, and then click **\+ Add**.
7. Choose which image to use:
    - Existing image: Select the checkbox, and then select a file.
    - New image: Click the field, and then browse to the location of a file.
8. Click **OK**.