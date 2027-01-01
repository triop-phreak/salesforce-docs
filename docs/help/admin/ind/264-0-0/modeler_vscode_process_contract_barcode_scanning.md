---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da3e96b6e649af48e17c7a71558f2ef472f7c78fe07fbe5979b4d4cdf4338639
title: Barcode Scanning
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_process_contract_barcode_scanning.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_process_contract_barcode_scanning.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc4157f5eb418a654823ad74cd6a8c3a69686c5a9799a97d8b7090a805d3da58
description: Supported standard codes, compressed UPC codes, and compressed EANs for barcode scanning in the application.
products:
  - Consumer Goods
release: "264"
---
# Barcode Scanning

Supported standard codes, compressed UPC codes, and compressed EANs for barcode scanning in the application.

The application currently supports these barcode types:

## Android

- QR\_CODE
- DATA\_MATRIX
- UPC\_E
- UPC\_A
- EAN\_8
- EAN\_13
- CODE\_128
- CODE\_39
- CODE\_93
- CODABAR
- ITF
- RSS14
- PDF417
- RSS\_EXPANDED

## iOS

- UPC\_E
- CODE\_39
- UPC\_A
- EAN\_13
- EAN\_8
- CODE\_93
- CODE\_128
- CODE\_39\_43
- QR\_CODE
- AZTEC\_CODE
- PDF\_417

A UI control can trigger the camera scan. It loads the device's default camera and scans the barcode. If the barcode scanning process is successful, the application makes a beep sound. Barcode scanning for iOS is supported only on versions iOS 7 and later. For reliable barcode detection, we recommend that you use iPad Air and later, as it has better camera hardware.

- **[Support for Bluetooth Laser Barcode Scanner on iOS](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_process_contract_support_bluetooth.htm&release=264.0.0&type=5)**  
    The Consumer Goods Cloud offline mobile app supports bluetooth laser barcode scanners on the iOS platform. When you scan a barcode by using a bluetooth laser barcode scanner, a barcodeScanned event is generated which can be handled by using the View action process contracts.
- **[Scan Prefixes and Suffixes](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_process_contract_scan_prefixandsuffix.htm&release=264.0.0&type=5)**  
    The scanner event sends all the data that’s included in a prefix-suffix bracket. The prefix and suffix are registered with the Bluetooth scanner and are added to each scanned result automatically. The event only contains the scanned code. For example, if you set ! as the prefix and carriage return as the suffix, scan a barcode representation of 123456 results in !123456\\r sent to the device. The bar code event contains only 123456. You can change the prefix and suffix by calling the `Facade.updateBTPrefixSuffixAsync()` function.