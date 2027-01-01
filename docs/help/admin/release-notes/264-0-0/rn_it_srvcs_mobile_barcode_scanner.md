---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23d9c64ec2f6d0c7a493a35fa84fff15144ff919013ad3f17460d9bc1b26be2e
title: Process Hardware Assets Faster with the Mobile Barcode Scanner
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_it_srvcs_mobile_barcode_scanner.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_it_srvcs_mobile_barcode_scanner.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d6d0933ac8fd9ed098b4ae82fea6e317ae189efb7d2f9ede6493fc641d98ab28
description: Stockroom managers, inventory auditors, and IT fulfillers scan barcodes and QR codes on hardware asset tags to look up records and process orders using the Salesforce mobile app. The Mobile Barcode Scanner uses device cameras, eliminating the need for third-party SDKs, AppExchange packages, or dedicated hardware.
products:
  - Cross Cloud
release: "264"
---
# Process Hardware Assets Faster with the Mobile Barcode Scanner

Stockroom managers, inventory auditors, and IT fulfillers scan barcodes and QR codes on hardware asset tags to look up records and process orders using the Salesforce mobile app. The Mobile Barcode Scanner uses device cameras, eliminating the need for third-party SDKs, AppExchange packages, or dedicated hardware.

**Where:** This change applies to the Salesforce mobile app for iOS and Android in Enterprise, Performance, and Unlimited editions with IT Service and the Hardware Asset Management add-on.

**Who:** Users need the appropriate Hardware Asset Management permissions to perform scanning actions. The Hardware Asset Management IT Fulfiller permission set provides access to fulfillment and return processing. Users with broader Hardware Asset Management roles, such as Asset Manager and Inventory Manager, can also perform these actions based on their assigned permissions.

**Why:** With the Mobile Barcode Scanner, you can:

- Scan up to 20 assets in a single session with multi-scan continuous mode, so stockroom workers process receiving faster.
- Catch fulfillment errors before they ship. The app immediately flags any mismatch between a scanned device and a fulfillment order line item. For example, scanning an iPhone for a MacBook Pro triggers an instant flag.
- Recover from missing records without leaving the workflow. If a scanned serial number doesn't match an existing asset, users can try again the scan or enter the serial number manually. They can also create the asset directly from the scan screen.