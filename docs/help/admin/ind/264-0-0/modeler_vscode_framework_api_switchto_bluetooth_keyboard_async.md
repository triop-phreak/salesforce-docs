---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b65534006fc95e1a908452c7dc581352b410a5f2e9d5387bccfdd5b31fd328b8
title: switchToBluetoothKeyboardAsync
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_framework_api_switchto_bluetooth_keyboard_async.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_framework_api_switchto_bluetooth_keyboard_async.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8121a455f6df29e8a1aecb481feb1840ff85c189804c6433108aaf9fe0904e62
description: Makes the Bluetooth keyboard as the active device and deactivates the Bluetooth laser barcode scanner.
products:
  - Consumer Goods
release: "264"
---
# switchToBluetoothKeyboardAsync

Makes the Bluetooth keyboard as the active device and deactivates the Bluetooth laser barcode scanner.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

None

## Returns

Returns a promise. The promise is resolved on the successful activation of the Bluetooth keyboard. If the Bluetooth keyboard activation fails, the promise is rejected with error.