---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 74c2e0474799c1401cbcfc494d89e3b074fc41b4d5facc0725e8a7a513fcf367
title: Add Custom Images
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_add_image.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_add_image.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 53cc4567805ba9d11c7187c821496a6e038737833901d5b33f331f6d80fd54ca
description: To render logos, icons, and custom images in a PDF print, declare image attributes in the PrintLayout contract.
products:
  - Consumer Goods
release: "264"
---
# Add Custom Images

To render logos, icons, and custom images in a PDF print, declare image attributes in the PrintLayout contract.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

The supported attributes are:

   
| Attribute | Description | Data Type | Required |
| --- | --- | --- | --- |
| name | Unique name of the image. | String | Yes |
| type | Specify Image. | String | — |
| mimeType | Corresponds to the image type specified in Modeler for the selected imageId. | String | — |
| imageID | Specify the image ID corresponding to the image ID available in the model. The supported types are PNG and SVG. | String | Yes |

If the print engine cannot resolve an image at runtime, a broken image icon is shown. Also, image attachments are not supported.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_example.png)

Example For declaring the image of a custom logo to print in the PDF.

```
<Declarations>
  <DataDeclaration name="myLogo" type="Image" mimeType="image/png" imageId="myLogo"></DataDeclaration>
</Declarations>
```

In an <img> tag, use the image myLogo with this syntax:

`<img src="https://help.salesforce.com/s/%7B%7Bpath=Declarations::myLogo%7D%7D"/>`