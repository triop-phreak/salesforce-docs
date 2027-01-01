---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d722a0f7d3eca53d0a704899e5aa3bbfe0433908abd6c3aa5df1ff60cc1c0eae
title: Program the Datalogic Scanner for Point of Sale
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_hardware_program_datalogic_scanner.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_program_datalogic_scanner.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e33fdcb7dcb7ce353fa67414f77e8896bfb64a1ccd896603962a199ad194d848
description: Scan configuration barcodes from the Datalogic Product Reference Guide to change how the Magellan 1500i formats scans in Point of Sale (POS), or to reset the scanner.
products:
  - Commerce
release: "264"
---
# Program the Datalogic Scanner for Point of Sale

Scan configuration barcodes from the Datalogic Product Reference Guide to change how the Magellan 1500i formats scans in Point of Sale (POS), or to reset the scanner.

#### See Also

- [Datalogic Scanner Support in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_datalogic_scanner_support.htm&release=264.0.0&type=5 "The Datalogic Magellan 1500i is a corded barcode scanner that connects to a supported Epson printer's USB port. The USB port passes the scanned data to Point of Sale (POS).")

## Disable Label ID

Program the Magellan 1500i by scanning configuration barcodes from the [Datalogic Product Reference Guide](https://www.datalogic.com/eng/retail-transportation-logistics-healthcare-gs1-digital-link-other-applications/fixed-retail-scanners/magellan-1500i-pd-848.html#download). Programming mode exits automatically after about 5 minutes of inactivity, and removing power mid-session discards changes.

By default, the Magellan 1500i can add a Label ID character (for example, `#`) to the front of every scanned barcode. POS treats the prefixed value as a different product and shows **Product unavailable**.

1. In the POS app, disconnect the printer the scanner is attached to.
2. Scan **Enter/Exit Programming Mode** from the Datalogic guide.
3. Scan the **Label ID = Disable** barcode (command `020500`) from the guide.
    
    On a factory-default 1500i, Label ID turns off. Skip this step unless scanned values arrive with a leading symbol.
4. Scan **Enter/Exit Programming Mode** again to save.
5. Power-cycle the printer with the scanner attached, then reconnect the printer in Device Manager.

## Match the Keyboard Country to the iPad

In USB Keyboard (HID) mode, the Magellan 1500i defaults to US keyboard scan codes. If the iPad uses a different layout, such as French (AZERTY), numeric barcodes decode as accented characters or symbols instead of digits. In that case, lookups fail even though the scanner beeps normally.

1. In the POS app, disconnect the printer the scanner is attached to.
2. Scan **Enter/Exit Programming Mode** from the Datalogic guide.
3. Scan the configuration barcode from the guide that matches the iPad's keyboard layout.
    
      
    | iPad Keyboard Layout | Scanner Keyboard Country | Datalogic Command |
    | --- | --- | --- |
    | United States (QWERTY) | USA | 030200 (default) |
    | France (AZERTY) | France | 030204 |
    | Other | Match the iPad's region | See the guide's "Keyboard Country Mode" page |
4. Scan **Enter/Exit Programming Mode** again to save.
5. Re-test by scanning a barcode in the POS app.

Label ID and keyboard country are independent settings. A scanner can have Label ID disabled but still use the wrong keyboard country, or the reverse. When scans come in wrong, check both settings.

## Reset the Scanner

If scanning stops working after a reset, or the scanner must return to a known-good state, put the scanner back into the correct USB mode.

1. In the POS app, disconnect the printer the scanner is attached to.
2. With the scanner still connected to the printer USB port, scan **Return to Factory Settings** from the Product Reference Guide.
    
    A factory-reset 1500i displays as USB Keyboard HID, USA layout, Label ID disabled.
3. Reapply the Label ID and keyboard country settings if needed.
4. Power-cycle the printer with the scanner attached, then reconnect the printer in Device Manager.