---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c36bcc2988e8a667973e87d24ee10258e4e5484550021f1e0c07a80549fbad5f
title: copyAttachmentAsync()
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_facade_copyattachmentasync.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_copyattachmentasync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b36e0b46231f674f43c5d99092fb65552ab1453c24ff3b0c1334a54681380493
description: This Framework function is used to copy the file and the related thumbnails.
products:
  - Consumer Goods
release: "264"
---
# copyAttachmentAsync()

This Framework function is used to copy the file and the related thumbnails.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

- `srcBlobPkey`: is the Pkey of the source from where the attachment is copied. The value of the parameter should be a non-empty string.
- `destBlobPkey`: is the Pkey of the destination to which the attachment is copied. The value of the parameter should be a non-empty string.
- `tableName`: table in which the Pkey would be used. The value of the parameter should be a non-empty string.

## Returns

- `result`(promise): The API returns a promise.The fulfilled promise contains the result. If invalid input parameters are given, the promise is rejected.

## Example

```
var srcPkey = "00100000003ifwfs",
destPkey = "fs1000fw00i31100",
tableName = "BpaAttachment";
Facade.copyAttachmentAsync(srcPkey , destPkey, tableName).then(
function (info) {
// info is an object containing the following properties -
// info.width = 100
// info.height = 200
// info.path = "BpaAttachmentBlob/fs1000fw00i31100.png"
console.log("copy file success:" + JSON.stringify(info));
},
function (error) {
console.log("copy file failure:" + JSON.stringify(error));
});
```