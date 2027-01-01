---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 828914289ce50ae4d00c2aa12e419d9a61d687b504d199ac9d48492a8457f8f4
title: getPreviewPathAsync(blobMeta, path, fileType)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_framework_api_attachments_get_preview_path_async.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_framework_api_attachments_get_preview_path_async.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 73ca3a68e413632c69b819219fb03a64e744ffaa377587d78f6fa720e805fb17
description: Gets the complete path of the preview attachment
products:
  - Consumer Goods
release: "264"
---
# getPreviewPathAsync(blobMeta, path, fileType)

Gets the complete path of the preview attachment

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

- blobMeta: Blob meta information.
- path: Full path of the attachment
- fileType: File type of the attachment. For example, image/jpg, or jpg.

## Returns

A Promise that is resolved with a complete path on its completion.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_note.png)

Note An additional fileType parameter is required in Consumer Goods Cloud.

## Example

```
var pathCameraSavedMyImage = "C:\\Data\\MyFiles\\image.png";
var blobMeta = {
    "path" : pathCameraSavedMyImage
};
Attachment.getPreviewPathAsync(blobMeta, pathCameraSavedMyImage).then(
    function (path) {
    // Handle success
    console.log(path);
}, function (error) {
    // Handle error
    console.error(error);
});
```