---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e54d58e121282e13a317242b7155e0ac374df17699bad3723095617408bb9851
title: getFileExtension(blobMeta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_framework_api_attachments_get_file_ext.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_framework_api_attachments_get_file_ext.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 860aa5d590da47bdaa73ef96bb0b70ca806a22c413d68eda75d80e587a7d369b
description: Gets the file name including the extension.
products:
  - Consumer Goods
release: "264"
---
# getFileExtension(blobMeta)

Gets the file name including the extension.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

blobMeta: Blob meta information. It must have resolved paths and some checks.

## Returns

The file extension. Null is returned if missing extension.

## Example

```
var blobMeta = {
    "path" : "PrdAttachmentBlob\/00100000007gl7th.jpg",
    "width" : 480,
    "height" : 194
};
var fileExt = Attachment.getFileExtension(blobMeta); // Returns "jpg"
```