---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e859068167381419ce74b2832fc5c017c07ca5034e1c334079ef8ef60aa58b1
title: saveFileAsync((content, fileType, compressed)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_facade_savefileasync.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_savefileasync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fbbe465b13c9bd0ce423e124ca076df3afa699ea14674099764c2d65363943a8
description: This method saves the file.
products:
  - Consumer Goods
release: "264"
---
# saveFileAsync((content, fileType, compressed)

This method saves the file.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

- `content`: Refers to the content of the file.
- `fileType`: Refers to the type of the file to be saved. The file type must be an extension.
- `compressed`: Refers to the optional parameter, which is used to compress the file. It has two values: true or false. Any value other than the specified value is considered as false.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_note.png)
    
    Note Note: The optional parameter, `compressed`, is only applicable in Consumer Goods Cloud (CG Cloud) solution and is supported only on the device. In HESA for Cloud, the parameter is considered as `false` even if the value passed is `true`.

The method throws an exception when parameter compressed is used in the following scenarios:

- Used for files other than JSON file type.
- Used in CG Cloud with Compressed parameter as `true`.