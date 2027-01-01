---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2812e87396832f38393d59c8a3c473adfeb392c3a3aa33fdde92196f181c0b23
title: Star Micronics Printer Troubleshooting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_hardware_star_printer_troubleshooting.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_star_printer_troubleshooting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b5f1297208c713fdafff390cdd5769cde3e6b4f99a368d6e32332a9dc7bdf95
description: Address common issues with your Star Micronics printer in Point of Sale and get it working again.
products:
  - Commerce
release: "264"
---
# Star Micronics Printer Troubleshooting

Address common issues with your Star Micronics printer in Point of Sale and get it working again.

This article is organized by the issues that have been reported over the last few years. Each issue is discussed in a separate section. The title of the section describes the issue. The bullets underneath specify the symptom to check, and each symptom contains the steps to perform to bring the hardware back to function.

For Epson printer setup guides, refer to:

- [Star Printer Setup Guide](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_star_micronics_printer_setup.htm&release=264.0.0&type=5 "Connect Star Micronics mC-Print3 printers to your POS app to print receipts. Make sure your Point of Sale (POS) app meets the minimum build requirement before you configure app settings in the CMS.")
- [Star mPop Setup Guide](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_star_mpop_setup.htm&release=264.0.0&type=5 "Connect the Star mPOP receipt printer to your iPad via Bluetooth to print receipts. In Point of Sale CMS, configure the register by selecting Star mPop as the model and Bluetooth as the connection type.")

For a comprehensive list of supported printer models, refer to [Supported Hardware.](https://help.salesforce.com/s/articleView?id=commerce.rt_hw_supported.htm&release=264.0.0&type=5 "Point of Sale on iOS provides certified support for terminals, iPad stands, barcode scanners, printers, and cash drawers.")

The recommended firmware version is 3.1 and greater.

## Troubleshooting Process Guidelines

After you follow the steps described for your symptom, if the issue isn't resolved, it is recommended to go through these steps to get the hardware back to function.

- Start Fresh
    - Reboot the iPad
    - Relaunch the POS app
    - Power cycle the printer
- Check App Config Settings in CMS
    
    - Check and verify the iPad region in your iPad settings. This may cause a wrong app config to be downloaded
    - Check the register settings for the correct printer type and connection type

## Common Star Micronics Printer Issues and Resolution Steps

Resolve common issues with Star printers in Point of Sale by reviewing error messages and following troubleshooting steps.

### Star Printer Stays Connected in 1:N Topology

If a register is configured as an mPOS, the printer retains the connection to the selected printer. This connection prevents other mPOS from connecting to the same printer.

Currently, there's no resolution for this issue. Salesforce is working on a fix to address this limitation in the upcoming releases.

### Modern POS in Background but Nothing Happens

Star printers don't support any functionality while Modern POS is in the background.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important Keep the Modern POS in the foreground while performing all actions.

### USB Scanner Not Scanning Products

1. Check if the printer is shown in the Device Manager
    1. If you don't see it, follow the steps to connect the printer in the [Star Printer Setup Guide.](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_star_micronics_printer_setup.htm&release=264.0.0&type=5 "Connect Star Micronics mC-Print3 printers to your POS app to print receipts. Make sure your Point of Sale (POS) app meets the minimum build requirement before you configure app settings in the CMS.")
2. Scanner laser is off
    1. Replace the USB scanner.
3. Check the register settings in CMS
    1. Make sure that the scanner's connection type is USB.

### Cash Register Not Opening

1. Check if the printer is shown in the Device Manager
    1. If you don't see it, follow the steps to connect the printer in the [Star Printer Setup Guide.](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_star_micronics_printer_setup.htm&release=264.0.0&type=5 "Connect Star Micronics mC-Print3 printers to your POS app to print receipts. Make sure your Point of Sale (POS) app meets the minimum build requirement before you configure app settings in the CMS.")
2. Check the cash register cable to the printer
    1. Make sure that the cable ends are marked and connected correctly.
    2. APG cash drawers and Star Micronics cash drawers work with different cables. Make sure that you use the correct cable.
3. Check the register settings in CMS
    1. The **Disconnected** cash drawer setting disables cash register operations.
4. Make sure that the drawer isn't locked or broken

### Printer Not Shown in Device Manager

1. Check if the iPad is connected to the iPad (2.4A) USB port of the printer
    1. Use an Apple genuine cable.
    2. The Star USB port can't power an iPad Pro. Connect to the printer via IP and charge the iPad from the power source.
2. If the mC-Print3 doesn't appear over USB, check the cable
    1. Make sure that the USB-A (printer) to USB-C (iPad) cable carries data. A cable that charges the iPad can still leave the printer undiscovered, and cables sold only for charging don't work.
    2. For iPads with USB-C, use a USB-C to USB-A cable that is a USB 2.0 or later certified product, is compatible with 3A or more, and is 2 m or shorter. These are Star's requirements. For details, see the [Star mC-Print3 selection guide](https://www.star-m.jp/products/s_print/mcprint3/selection_guide/en/).
    3. To isolate a cable problem, compare with a Lightning iPad. A USB-A to Lightning cable works on Lightning iPads.
3. Check the register settings in CMS
    1. Select the correct printer in the CMS. For this setup to work, select the mC-Print3 or TSP650 series.
    2. Make sure that the connection type matches the connection that the iPad uses.
4. Connection type is set to Bluetooth
    1. Make sure another printer is bound to the Bluetooth printer.
    2. To unpair, tap **Forget this device** on the currently connected iPad. Then retry pairing.
5. Connection type is set to IP
    1. Check the local IP address of both the iPad and printer. The first three numbers in both IP addresses match.
    2. Check the firewall and routing restrictions, which can block communication between these two network addresses.
    3. Run one of the Star apps on your iPad. For details, see [Star App Store Apps](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_star_printer_troubleshooting.htm&release=264.0.0&type=5 "Confirm that your device on which you use the Point of Sale (POS) app supports the Star App to which you want to connect. Consider updating your firmware version so you have access to the latest features."). The utility discovers the printer. Verify the printer's operations in the utility.
    4. Make sure your printer and iPad are on the same network subnet.

### Printer Not Connected in Device Manager

1. Not connected via Bluetooth
    1. If the printer isn't listed in **Settings > Bluetooth**, or the printer is listed in **Other Devices** but you can't connect by tapping it, the printer is connected via USB. USB printers don't appear in Bluetooth settings.
2. Not connected via USB
    1. Check if the iPad is connected to the printer via Lightning cable.
    2. Plug the USB into the USB port on the printer, which is allocated for the iPad. The label iPad 2.4 V appears on the printer.
    3. The charging symbol appears on the battery icon in the top right corner of the iPad.
    4. Manually removing the USB cable clears the printer that Device Manager auto-connects to.

### Received Printer Port Error or Failed to Open Port on iPad When Printing

This issue occurs when the connection breaks while Modern POS tries to send commands to the printer.

1. Check if the printer has power
    1. The blue LED light next to the circular power button on the printer appears.
    2. If not, make sure the printer is plugged in and the power strip or plug point has power.
2. If you have a connected cash drawer, make sure that it's closed
3. Test the printer by using one of the Star apps. See [Star App Store Apps](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_star_printer_troubleshooting.htm&release=264.0.0&type=5 "Confirm that your device on which you use the Point of Sale (POS) app supports the Star App to which you want to connect. Consider updating your firmware version so you have access to the latest features.")
4. Reset in the Device Manager
    1. Unplug the cable from the iPad.
    2. Go to the **Device Manager** screen and select the trash can to remove the printer.
    3. Go back to the home screen.
    4. Plug the Lightning cable back into the iPad.
    5. Reload the **Device Manager** screen.
    6. The printer screen appears, starting with MC3 or TSP.
    7. **Tap to Connect**.
    8. After you connect, a blue check mark appears next to the printer.
    9. If you don't see the blue check mark, [start over](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_star_printer_troubleshooting.htm&release=264.0.0&type=5 "Address common issues with your Star Micronics printer in Point of Sale and get it working again.").

### Printing but No Printout

This issue occurs when the connection breaks while Modern POS tries to send commands to the printer.

#### Printer Prints Receipt but Continues to Print with Blank White Paper or Cash Drawer Pops Open After a Credit Card Transaction

In this case, set the thermal paper correctly. Check for jammed paper. Open the lid, make sure that the paper is rolled neatly, and try again. If these steps don't work, reset the printer as described in the preceding instructions.

### Other Printed Errors

This issue occurs when the connection breaks while Modern POS tries to send commands to the printer.

1. Red LED showing on the front of the printer
    1. Make sure the paper lid is properly closed.
2. Printer paper jammed error
    1. To open the printer's front lid, pull the lid on the left. Remove the paper roll, roll the paper nicely, and insert the roll back into the printer.
3. Printer out of paper error
    1. Open the printer's front lid by pulling the lid on the left. Remove the spool from the last paper roll. Place the paper roll and close the lid. Refer to the section, [setting up the printer](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_star_micronics_printer_setup.htm&release=264.0.0&type=5 "Connect Star Micronics mC-Print3 printers to your POS app to print receipts. Make sure your Point of Sale (POS) app meets the minimum build requirement before you configure app settings in the CMS.") for proper paper placement.
4. No LED lights on the front of the printer
    1. The printer isn't receiving any power. Plug in the power cord, and then check that it's connected to the back of the printer.
5. Unable to print via IP
    1. Check the printer's IP address via the Star Printer self-test. To do this, hold the feed button down while turning the printer on. An IP address appears.
    2. Make sure that the printer and the device that you use to print are on the same local network. Salesforce can't see your network, so ask someone on-site to check.
    3. Test the printer by using one of the Star apps. See [Star App Store Apps](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_star_printer_troubleshooting.htm&release=264.0.0&type=5 "Confirm that your device on which you use the Point of Sale (POS) app supports the Star App to which you want to connect. Consider updating your firmware version so you have access to the latest features.").
    4. If all else fails, try to reset the printer and retest. For instructions, see [Star network initialization instructions](https://www.star-m.jp/products/s_print/mcprint3/manual/en/settings/initializingNetwork.htm).
6. Not Connected Printer Error Message
    1. Go to the Device Manager screen in the **Hamburger Menu**.
    2. Find the printer entry under the printer section on the **Device Manager** screen.
    3. Check if there's a blue checkmark in front of the printer entry. If not, tap on the printer entry. Make sure you see the blue checkmark before proceeding.
7. **Connection Failed** shows in Device Manager
    1. For IP-connected printers, check the printer's IP address via the Star Printer self-test. To do this, hold the feed button down while turning the printer on. An IP address appears.
    2. Make sure that the printer and the device that you use to print are on the same local network. Salesforce can't see your network, so ask someone on-site to check.
    3. Test the printer by using one of the Star apps. See [Star App Store Apps](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_star_printer_troubleshooting.htm&release=264.0.0&type=5 "Confirm that your device on which you use the Point of Sale (POS) app supports the Star App to which you want to connect. Consider updating your firmware version so you have access to the latest features.").
    4. If all else fails, try to reset the printer and retest. For instructions, see [Star network initialization instructions](https://www.star-m.jp/products/s_print/mcprint3/manual/en/settings/initializingNetwork.htm).
8. Cash Drawer is Already Open, Please Close and Retry
    1. The POS determines that your cash drawer is open when it tries to open the drawer. Make sure that the cash drawer is closed before you use it.

## Star App Store Apps

Confirm that your device on which you use the Point of Sale (POS) app supports the Star App to which you want to connect. Consider updating your firmware version so you have access to the latest features.

### Star Quick Setup Utility (Recommended)

Any MCP3x series printers with firmware 3.1 or higher:

1. Download and install the [Star Quick Setup Utility](https://apps.apple.com/gb/app/star-quick-setup-utility/id1549088652) app from the App Store.
2. Tap **Selected Printer** at the top and select your printer.
3. Under **Printer Operation Check**, select **Printer Test** to verify printing functionality.
4. Select **back** and tap **Printer Status**. Verify there are no errors to address.
5. Select **back** to **Printer Operation Check**, followed by **Back** again to **Home**.
6. Next under **Top Menu** select **Start Guide** and tap **Check Available Functions** under **Printer Diagnosis**.
7. Under **Support Interface Information**, verify the interface you want to connect to the Modern POS is supported for your device.
8. Consider updating your firmware version by tapping **Update Firmware** in the lower right corner.

### Star PRNT SDK

Any MCP3x/TSP650 series printer:

1. Download and install the [Star PRNT SDK](https://apps.apple.com/gb/app/star-quick-setup-utility/id1549088652https://apps.apple.com/us/app/starprnt-sdk/id569792039) app from the App Store.
2. Under **Destination Device** at the top, select your printer.
3. Under **Printer**, tap **Sample**, your choice of language and **Text Receipt**. Your printer prints a sample receipt. Select back.
4. Under **Device Sample**, tap **Sample** and validate that your device is working properly.

An older printer firmware doesn’t prevent you from printing, but in some cases, you can have features missing. As an example, the SteadyLAN feature isn't accessible before firmware 2.3. To update, use the [Star Quick Setup Utility](https://apps.apple.com/gb/app/star-quick-setup-utility/id1549088652) app.