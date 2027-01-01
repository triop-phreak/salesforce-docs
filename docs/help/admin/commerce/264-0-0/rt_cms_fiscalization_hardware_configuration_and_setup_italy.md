---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11ebdb842a00d661f5653686da4002814717e079794488ed441f4610505a893e
title: Hardware Configuration and Setup - Italy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_fiscalization_hardware_configuration_and_setup_italy.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_fiscalization_hardware_configuration_and_setup_italy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b295cd4e1e6950216d4ad3c50183abc00989dd2471e5f0eb69f4ce9b2cf14f59
description: Set up your Epson fiscal printer to connect to your POS. Then, obtain the IP address so you can manually add the printer to the POS app and begin fiscalization.
products:
  - Commerce
release: "264"
---
# Hardware Configuration and Setup - Italy

Set up your Epson fiscal printer to connect to your POS. Then, obtain the IP address so you can manually add the printer to the POS app and begin fiscalization.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td></tr></tbody></table>

\*\*Setting Up Your Epson Printer\*\*

This is an image of an example Epson printer and its available ports.

- 1\. USB Port for the numeric keyboard
- 2\. Ethernet port
- 3\. Display port
- 4\. Power port

![Ports marked on an Epson printer](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_fiscalization_epson_italy.png)

## Set up the Printer

Follow these steps to set up your printer.

1. Put the display cover in the display so the cable hangs out.
2. Connect the display to the display port (3).
3. Connect the numeric keyboard to the printer through the USB port (1).
4. Connect the Ethernet cable from your router to the Ethernet port (2).
5. Insert the paper roll into the printer.
6. Connect the power port (4) to the printer and turn the switch on.
7. If everything is correctly set up, the display looks like this.![Cash Register Display when printer is correctly set up](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_fiscalization_drinter_display_italy.png)

A representative from the tax authority will need to validate the production setup in terms of both hardware and software in the actual store.

## Obtain IP Address

The default IP address of the FP90 printer is 192.168.0.2. However, this value may be different.

To obtain the IP address, make certain the printer is connected to a network using an ethernet port.

1. Begin when the printer display shows STATO REGISTRAZIONE.
2. Enter 3333.
3. Press CHIAVE.
4. Enter 19.
5. The display should now show the following information:![IP address of register connected to printer](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_fiscalization_ip_address_italy.png)
6. Press SUBTOTALE and the printer will print the IP address along with other network details on the receipt.

## Disabele Auto Opening of Cash Drawer

By default, when the receipt is printed, the cash drawer will reopen. To turn this off, press the following combination using the numeric keyboard:

1. Start from the state where the printer's display shows STATO REGISTRAZIONE.
2. Enter 3333.
3. Press CHIAVE.
4. Enter 1.
5. Press SUBTOTALE. This action will print out the menu with index keys for each setting.
6. Check the number of the index for the cash drawer (AP.?AUT.?CASSETTO). It should be index 26.
7. Input the index 26.
8. Change the status by pressing X and the updated status should be 0.
9. Press CONTANTE.
10. Press CHIAVE.

## Enable Rounding on Printer

By default, rounding of the total amount will be disabled on the printer. To turn it on, press the following combination using a numeric keyboard.

1. Start from the state where the printer's display shows STATO REGISTRAZIONE.
2. Enter 3333.
3. Press CHIAVE.
4. Enter 15.
5. Press CONTANTE until flag 27.
6. Check that the value is 1 or press 1 to update.
7. Press CONTANTE.
8. Press CHIAVE.

## Enable Printer in POS App

Epson fiscalization models can't be discovered automatically in the network. The printer's IP address must be added manually into the POS app. After the IP address is known:

1. Register setup should have the printer set up to the IP connection and the printer type should be Epson All.
2. On the POS app, go to the Device Manager screen.
3. Tap on Add Printer and enter the IP address shown by the printer based on the instructions covered in Obtaining IP Address section of this article.
4. The POS app will connect to the printer via IP. A message will be shown if there has been an error. Otherwise, the printer will be added to the Device Manager screen.

## Enable Reprints on Printer

For reprints, a manual login to the printer must be performed. To do that, press the following combination using the numeric keyboard:

1. Start from the state where the printer's display shows STATO REGISTRAZIONE.
2. Enter 3333
3. Press CHIAVE.
4. Enter 39.
5. Press the following keys: 17, 18, 19, 20, 21.
6. Press G.

## Change Logout Time

After login is done, by default, the printer will log out again in 30 minutes. To update this time, press the following combination using the numeric keyboard. Make sure to perform the login first to change the logout time frame.

1. Start where the printer display shows STATO REGISTRAZIONE.
2. Enter 3333.