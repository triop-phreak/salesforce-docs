---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9494260e42764fa5c4f388323a700d3728f1f944bcc52bb751cd90aa2ffc5b9f
title: Update an Image
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_update_an_image.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_update_an_image.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d9d94499c6e376114992c87efc6cfafa99d609b00185401c81d409a7f931e58
description: Add custom or modified images and icons in the app by updating the corresponding image contract.
products:
  - Consumer Goods
release: "264"
---
# Update an Image

Add custom or modified images and icons in the app by updating the corresponding image contract.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23820e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23820e54 ">To update an image</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23820e54 ">Customizer, Admin</td>

          </tr>
        </tbody>
      </table>

1. At the command prompt or in a Terminal window, change directory to the folder where the custom or replacement image file is saved.
2. Generate the Base64-encoded string for the replacement image file. Run: `sf modeler workspace utils base64encode --input $filePath$`.
    
    For `--input $filePath$`, specify the path to the file for which the Base64-encoded string is required. The Base64-string of the file is written to the console.
3. Open the image contract of the existing image that you want to update.
4. Copy the new Base64-encoded string from the console to the <default> tags.
5. Update the mimetype attribute if the new image file format is different from the existing format.
    
    | Image Format | Mimetype Value |
    | --- | --- |
    | image.svg | image/svg+xml |
    | image.png | image/png |
6. Save your changes and check in the modified image contract.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_example.png)

Example

Modified Barcode.image.xml image contract

```markup
<?xml version="1.0" encoding="utf-8"?>
<Image xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" id="Barcode" schemaVersion="0.0.0.5">
  <default mimetype="image/png">LDE3LjYsMTUuOSwxNC45LDE1eiIvPg0KCTwvZz4NCgk8ZyBpZD0iVW5yZWFkX01lc3NhZ2UiPg0KCTwvZz4NCgk8ZyBpZD0iRWRpdF9NZXNzYWdlIj4NCgk8L2c+DQoJPGcgaWQ9IkluYm94Ij4NCgk8L2c+DQoJPGcgaWQ9IkFkdmFuY2VkX1NlYXJjaCI+DQoJPC9nPg0KCTxnIGlkPSJJZGVhX3gzRl8iPg0KCTwvZz4NCgk8ZyBpZD0iUGFja2FnZXMiPg0KCTwvZz4NCgk8ZyBpZD0iX3gzRl9fMV8iPg0KCTwvZz4NCjwvZz4NCjwvc3ZnPg0K
<!-- details skipped for brevity -->
  </default>
</Image>
```