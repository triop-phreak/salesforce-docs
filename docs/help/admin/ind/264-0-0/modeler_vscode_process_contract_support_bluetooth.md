---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a32e571092474ac74a5fc6855b3c3a6e58aad32c80ffe33ba50837760ae2b676
title: Support for Bluetooth Laser Barcode Scanner on iOS
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_process_contract_support_bluetooth.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_process_contract_support_bluetooth.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0963acdf456968020903036d8301567956aa33de12857ef07e0c4a86d4f27343
description: The Consumer Goods Cloud offline mobile app supports bluetooth laser barcode scanners on the iOS platform. When you scan a barcode by using a bluetooth laser barcode scanner, a barcodeScanned event is generated which can be handled by using the View action process contracts.
products:
  - Consumer Goods
release: "264"
---
# Support for Bluetooth Laser Barcode Scanner on iOS

The Consumer Goods Cloud offline mobile app supports bluetooth laser barcode scanners on the iOS platform. When you scan a barcode by using a bluetooth laser barcode scanner, a barcodeScanned event is generated which can be handled by using the View action process contracts.

Example of an barcodeEvent:

```markup
<Action actionType="View" name="ShowView">
    <UIDescription>FrameworkReference::AppleBtKbScannerUI</UIDescription>
    <Events>
        <Event name="barcodeEvent" action="scan" />
    </Events>
</Action>
```

The Process contract supports the ExternalEvents element to add the barcode event as an external event as shown in here:

```markup
<ExternalEvents>
    <Event name="barcodeEvent" action="scan" />
</ExternalEvents>
```

The event contains a single parameter code that corresponds to the scanned barcode as a String value.

Create a barcodeScanned event handler by using this XML code.

```markup
<Action name="scan" actionType="LOGIC" call="ProcessContext::btHelper.setBarcodeFromEvent">
    <Parameters>
        <Input name="barcodeData" value="event.code" />
    </Parameters>
</Action>
```

Due to technical reasons, only the characters and digits with an ASCII code between 32 (SPACE) and 127 (DEL) are recognized. Furthermore, ASCII code 10 (line feed) and 13 (carriage return) are supported. All other characters aren’t recognized during scanning and can’t be used for scanning prefixes and suffixes. For more information on creating barcode events in Visual Studio Code Based Modeler, see [Barcode](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_process_contract_actiontypes.htm&release=264.0.0&type=5 "List of action types of an action element and their purpose.").