---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 199eef2dc697a7d3f0df73092b695a624e685ca0506106df80a2eb2e695aa324
title: Set Up Datalogic Scanner in Point of Sale CMS
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_hardware_setup_datalogic_scanner.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_setup_datalogic_scanner.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b5abbe0b431d6fd862acc3e69e17694294872cd5fe67024d07f612d01b23be7a
description: Configure the Datalogic Magellan 1500i in Point of Sale CMS. Then connect the scanner through a supported Epson printer's USB port.
products:
  - Commerce
release: "264"
---
# Set Up Datalogic Scanner in Point of Sale CMS

Configure the Datalogic Magellan 1500i in Point of Sale CMS. Then connect the scanner through a supported Epson printer's USB port.

#### See Also

- [Datalogic Scanner Support in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_datalogic_scanner_support.htm&release=264.0.0&type=5 "The Datalogic Magellan 1500i is a corded barcode scanner that connects to a supported Epson printer's USB port. The USB port passes the scanned data to Point of Sale (POS).")

## Configure Scanner Settings

Add the Magellan 1500i as a peripheral in CMS.

1. In CMS, go to **Apps** and edit an app configuration.
2. Go to **Modules** | **Peripherals** | **Supported Barcode Scanners** and select **Epson Accessory**.
3. Save the peripheral.

## Configure Register Settings

Assign the Magellan 1500i to a register.

1. In CMS, go to **Store Management** | **Registers**.
2. Select a store and edit a register.
3. Under **Scanner**, set **Connection Type** to **USB**.
4. Save the register settings.

## Connect Scanner to a Printer

Connect the Magellan 1500i to a supported Epson printer's USB port. The scanner has no USB port of its own for an iPad.

1. Plug the scanner's USB connector into the Epson printer's USB port.
2. Power-cycle the printer with the scanner connected.
    
    The scanner beeps to indicate it's powered on.
3. In the POS app, go to **Device Manager** | **Printers** and select the printer the scanner connects to.

Use auto-discovery to connect the printer instead of entering the IP address manually. Auto-discovery connects the printer over the secure channel that the scanner passthrough requires.