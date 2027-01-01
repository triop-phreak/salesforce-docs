---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f8cff6e01da6a904f3d563db9b85f1eecb8c19d9095a88341e64db58bc8774e
title: getBarCodeScannerDataAsync()
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_facade_getbarcodescannerdataasync.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_getbarcodescannerdataasync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88eea8513a496a8e25fbcac2e9998923731c90eef79b0d8c81ba475038ecbc28
description: Load the device's default camera and scan the barcode.
products:
  - Consumer Goods
release: "264"
---
# getBarCodeScannerDataAsync()

Load the device's default camera and scan the barcode.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Return Value

A promise with the barcode data in an object that contains result text, barcode format, and status. The status indicates whether the user canceled the scan.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_example.png)

Example

```
Facade.getBarCodeScannerDataAsync().then( function (result) {
var res = "Result: " + result.text + "</br>" + "Format: " + result.format;
Ext.Msg.alert('Scanned Data', res);
}, function (err) {
Ext.Msg.alert('Error', err);
} )
```