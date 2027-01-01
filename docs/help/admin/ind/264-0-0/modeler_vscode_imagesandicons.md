---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 00b8d3a08e141e83f6e71f613e9285cda0e9ed28453b98ed50478676f2dd23bb
title: Images and Icons in Themes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_imagesandicons.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_imagesandicons.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bfb0cdd63e53276f50150e8514709f35eab3b7b334648a9187c0594f4ce269fe
description: Learn about the images and icons that are available for the UI components in the Consumer Goods Cloud Offline mobile app, and how to customize them.
products:
  - Consumer Goods
release: "264"
---
# Images and Icons in Themes

Learn about the images and icons that are available for the UI components in the Consumer Goods Cloud Offline mobile app, and how to customize them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

Find the images and icons that are associated with a mobile theme as a ZIP file on the Details tab of the Sync Management app.

![Salesforce\_Theme\_Icons.zip attachment with images and icons in the active Salesforce theme](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/modeler_vscode_imagesandicons.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_note.png)

Note Each theme has its own images and icons in its ZIP file. An active theme file includes only the new or changed images and icons. The images and icons that aren’t a part of the .zip file are taken from the default theme.

Update the images and icons for a theme by uploading an attachment with new files for the theme.

![Upload Theme file](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/modeler_vscode_uploadtheme.png)

Keep these considerations in mind when working with theme images and icons.:

- The name of the image is the same as the default image name.
- Only PNG, GIF, and SVG files are supported.
- The attachment ZIP can’t exceed 10 MB.
- In an attachment, every new or updated image requires a unique name, including the file extension. For example, myPic.png and myPic.svg can’t be included in the same attachment.
- A default PNG or SVG image can be replaced in an attachment by an image with the same name but a different file extension. For example, you can replace the default image abc.pngwith the file abc.svgby uploading the SVG file in an attachment. You can't, however, replace a default PNG or SVG image with a GIF image of the same name.
- When you replace default images in a theme with new images, the new images maintain the aspect ratio of the default images.
- Image and icon file names can’t contain special characters.

The Sync engine downloads the ZIP file for each active theme to the Consumer Goods Offline mobile app, which validates the files. If the validation fails orthe theme isn’t available to users in the mobile app then the default theme is applied.. If the default theme validation also fails, then the mobile app uses standard theme settings.

Validation failures occur for any of these reasons:

- Theme attachment isn’t found on the device.
- Theme attachment size exceeds 10 MB.
- Theme attachment can’t be unzipped or extracted.
- Theme attachment doesn’t have the correct and predefined number of folders.
- Theme attachment ZIP file doesn’t contain any files.
- Theme attachment ZIP file contains images with extensions other than .png, .gif, and .svg.
- Images with the same names and different file extensions are found.