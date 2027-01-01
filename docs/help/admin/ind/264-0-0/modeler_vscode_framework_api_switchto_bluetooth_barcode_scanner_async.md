---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7a6b9029d6fed11ee863484c3cb61380546ddcb0eb52c613b12f50bc556fb6c2
title: switchToBluetoothBarcodeScannerAsync
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_framework_api_switchto_bluetooth_barcode_scanner_async.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_framework_api_switchto_bluetooth_barcode_scanner_async.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf9f03871e3c0ad2dc19e9844e2ef84e52f07d7e56faa770db574bc301bd9b62
description: Makes the Bluetooth laser barcode scanner as the active device and deactivates the Bluetooth keyboard.
products:
  - Consumer Goods
release: "264"
---
# switchToBluetoothBarcodeScannerAsync

Makes the Bluetooth laser barcode scanner as the active device and deactivates the Bluetooth keyboard.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

None

## Returns

Returns a promise. The promise is resolved on successful activation of the Bluetooth laser barcode scanner. If the Bluetooth laser barcode scanner activation fails, the promise is rejected with error.