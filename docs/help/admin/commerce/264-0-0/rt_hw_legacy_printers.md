---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3dbd604ca72dae4ff42b72ead29e6e62a37f8eb7bcf0e6fa00ff5ca5cd010452
title: Certify Legacy Printers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_hw_legacy_printers.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_hw_legacy_printers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d17f4e7d6785a50ca5ca47dcc15d01e047f8e8f2e685ec8f2c980c047e2f8130
description: Conduct validation tests across all supported interfaces (IP, Bluetooth, and USB) to certify a supported vendor's legacy printer for the POS app.
products:
  - Commerce
release: "264"
---
# Certify Legacy Printers

Conduct validation tests across all supported interfaces (IP, Bluetooth, and USB) to certify a supported vendor's legacy printer for the POS app.

To certify new printer models, first verify if the model is from a supported vendor (Epson or Star). For existing documentation on printer setups and troubleshooting, refer to the relevant [Configure and Manage Printers](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_configure_printers.htm&release=264.0.0&type=5 "Configure printers to produce customer documents from the Point of Sale (POS) app. Show the printer name instead of the MAC address.") articles.

Create separate test cases for each interface. For a comprehensive list of test cases, refer to [Files](https://help.salesforce.com/s/articleView?id=commerce.rt_hw_legacy_printers.htm&release=264.0.0&type=5). If you encounter issues while setting up the printer, follow these steps.

1. Confirm that the setup process is correct.
2. Test the printer using the vendor’s app ([TM Utility](https://apps.apple.com/us/app/epson-tm-utility/id726122574) for Epson and [StarQuickSetup](https://apps.apple.com/us/app/star-quick-setup-utility/id1549088652) for Star) available on the App Store.
3. Connect to the printer and check printer operations, including receipt printing.

If the setup is correct but problems persist, verify whether there is an open POS bug. If the issue remains unresolved, contact Salesforce Customer Support.

Files: [Printer Test Cases](https://resources.docs.salesforce.com/rel1/doc/en-us/static/pdf/PrinterTestCases.pdf)