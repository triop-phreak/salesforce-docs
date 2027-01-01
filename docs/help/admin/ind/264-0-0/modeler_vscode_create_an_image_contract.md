---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f006134981b4d132aabca4c7cdba7513a443fb12d27ee6486ec2ae05c6a26ac
title: Create an Image Contract
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_create_an_image_contract.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_create_an_image_contract.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0858a16767e688cb468195fe4e8587d7c666d0d17995b9f399deafb35c4339ca
description: Add new or custom images when customizing the Consumer Goods offline mobile app by using new image contracts.
products:
  - Consumer Goods
release: "264"
---
# Create an Image Contract

Add new or custom images when customizing the Consumer Goods offline mobile app by using new image contracts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24973e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24973e54 ">To create an image contract</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24973e54 ">Customizer, Admin</td>

          </tr>
        </tbody>
      </table>

The Images folder is in $workspaceFolder$/src in your Modeler workspace.

1. Create an XML file in a text or XML editor. Specify the filename in the $imageId$.image.xml format using alphanumeric characters in camel case. For example: Barcode.image.xml, CreateTripListIcon.image.xml.
2. Save the file in the $workspace/src/Images folder in your Modeler workspace.
3. Add this code to the $imageId$.image.xml file.`<?xml version="1.0" encoding="utf-8"?><Image xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" id="$imageId$" schemaVersion="0.0.0.5">  <default mimetype="">  </default></Image>`
    
    Set id to the unique alphanumeric ID of the image, matching the $imageID$ in the filename specified in step 1. For example: Barcode.
4. Generate the Base64-string of the image by running this utility command in Modeler CLI. `sf modeler workspace utils base64encode --input $filePath$`.
    
    The utility command is OS independent.
    
    For `--input $filePath$`, specify the path to the file for which the Base64-encoded string is required. The Base64-string of the file is written to the console.
    
    Sample command for the Barcode.svg image file:`sf modeler workspace utils base64encode --input ./Barcode.svg`
5. Copy the Base64-encoded string into the <Image>.<default> tag.
6. Depending on the file format of the image you want to add, specify one of these in the mimetype attribute:
    
    | Image Format | Mimetype Value |
    | --- | --- |
    | image.svg | image/svg+xml |
    | image.png | image/png |
7. Save your changes and commit the image contract.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_example.png)

Example Barcode.image.xml image contract

```markup
<?xml version="1.0" encoding="utf-8"?><Image xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" id="Barcode" schemaVersion="0.0.0.5">  <default mimetype="image/svg+xml">PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMjJweCIgaGVpZ2h0PSIyN3B4IiB2aWV3Qm94PSIwIDAgMjIgMjciIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CiAgICA8dGl0bGU+T3JkZXI8L3RpdGxlPgogICAgPGcgaWQ9IkxheW91dCIgc3Ryb2tlPSJub25lIiBzdHJva2Utd2lkdGg9IjEiIGZpbGw9Im5vbmUiIGZpbGwtcnVsZT0iZXZlbm9kZCI+CiAgICAgICAgPGcga<!-- details skipped for brevity -->  </default></Image>
```