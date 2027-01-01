---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b148b067b9063e5d1398da724fecec4530e034fc381a32d49ba9bad3a6fa0fdb
title: getActiveBluetoothPeripheralAsync
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_framework_api_get_active_bluetooth_peripheral_async.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_framework_api_get_active_bluetooth_peripheral_async.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 54ee1493408138147ae63091bb2ba996f268866790eaac04a59b515e89adf4f6
description: Returns which Bluetooth device (laser barcode scanner or keyboard) is active.
products:
  - Consumer Goods
release: "264"
---
# getActiveBluetoothPeripheralAsync

Returns which Bluetooth device (laser barcode scanner or keyboard) is active.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

None

## Returns

Returns a promise. On successful execution, the framework resolves the promise with a Bluetooth device type. In case of error, the promise is rejected.

## Example

- Success case
    
    ```
    {
        "result": "<one of the PeripheralManager.Types>"
    }
    ```
- Error case
    
    ```
    {
        "result": "<error message>"
    }
    ```