---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 905f67ab6b250baa0aef77bfb7813cb5cdd52bf701c41811cd945d154bf0e9cb
title: getPathAsync(blobMeta, fileType)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_framework_api_attachments_get_path_async.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_framework_api_attachments_get_path_async.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f74927db1dce9daf9ff9a4eee23d78fd53e3149aa62b11ddef4fb51c2e678e7d
description: Gets the complete path of the attachment.
products:
  - Consumer Goods
release: "264"
---
# getPathAsync(blobMeta, fileType)

Gets the complete path of the attachment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

- blobMeta: Blob meta information.
- fileType: File type of the attachment. For example, image/jpg, or jpg.

## Returns

A Promise that is resolved with a complete path on its completion.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_note.png)

Note An additional fileType parameter is required in Consumer Goods Cloud.

## Example

```
var blobMeta = {
    "path" : "PrdAttachmentBlob\/00100000007gl7th.jpg",
    "width" : 480,
    "height" : 194
};
Attachment.getPathAsync(blobMeta).then(function (path) {
    // Handle success here
    console.log(path)
}, function (error) {
    // Handle failure here
    console.error(error)
});
```