---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b86e437187df3ba7aad8c12d23ccdf82e8aaa5f3a20593b59772da973776f64f
title: PeripheralManager
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_framework_api_peripheralmanager.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_framework_api_peripheralmanager.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 92ae8799c0b866a6d7f4b887ae543e9e5d5627ed4f3105eb8768535700f59650
description: Identifies the type of Bluetooth device that is connected to the Consumer Goods offline mobile app device.
products:
  - Consumer Goods
release: "264"
---
# PeripheralManager

Identifies the type of Bluetooth device that is connected to the Consumer Goods offline mobile app device.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Returns

Type of Bluetooth device. Values are `BLUETOOTH_BARCODE_SCANNER` and `BLUETOOTH_KEYBOARD`. Default is `BLUETOOTH_BARCODE_SCANNER`.

## Sample Code

```
PeripheralManager.getActiveBluetoothPeripheralAsync().then(response => {console.log(response)});
PeripheralManager.switchToBluetoothKeyboardAsync().then(response => {console.log(response)});
PeripheralManager.switchToBluetoothBarcodeScannerAsync().then(response => {console.log(response)});
```

- **[getActiveBluetoothPeripheralAsync](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_framework_api_get_active_bluetooth_peripheral_async.htm&release=264.0.0&type=5)**  
    Returns which Bluetooth device (laser barcode scanner or keyboard) is active.
- **[switchToBluetoothBarcodeScannerAsync](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_framework_api_switchto_bluetooth_barcode_scanner_async.htm&release=264.0.0&type=5)**  
    Makes the Bluetooth laser barcode scanner as the active device and deactivates the Bluetooth keyboard.
- **[switchToBluetoothKeyboardAsync](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_framework_api_switchto_bluetooth_keyboard_async.htm&release=264.0.0&type=5)**  
    Makes the Bluetooth keyboard as the active device and deactivates the Bluetooth laser barcode scanner.