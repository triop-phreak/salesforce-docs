---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8fa6f270cd81d584dcd1e3a8fdf2c2e04416eb0ee0f014768a1b203158305565
title: Manage Registers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_settings_manage_point_of_sale_registers.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_manage_point_of_sale_registers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 20f539976e7f7cd58c032e87155be3f7f05e1e3807c8ea62605e69a453172be6
description: Add, monitor, and maintain POS registers in Point of Sale CMS.
products:
  - Commerce
release: "264"
---
# Manage Registers

Add, monitor, and maintain POS registers in Point of Sale CMS.

## Accessing the Registers Screen

You can access your store registers in the CMS on the store listing page.

1. Go to **Store Management > Store** to access your store listing.
2. Select **Registers** (cash register icon) for that store listing.

## View Registers Screen

The **View Registers** screen provides you with a view of a store's registers. You can change which store you're looking at by selecting another store from the dropdown menu at the top of the page.

This screen provides visibility of Active Registers, Inactive Registers, and DeletedRegisters.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_tip.png)

Tip You can add a new register by clicking **Create** at the top of the page. You can edit an existing register by clicking the edit icon on that register.

## Create and Edit Registers

You must enter a value for all required fields. For more details, see [Activate and Register Point of Sale App](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_activate_pos_app.htm&release=264.0.0&type=5 "Activate your iOS device and register it as an in-store Point of Sale (POS) register. First, install the POS app by using your organization's approved distribution method."). After all required fields are filled out, you can save the register by clicking **Save**. Clicking **Cancel** takes you back to the register view page.

For manual provisioning, the installation ID appears when you first activate the POS app on your device. Make note of that ID, and select it when you create the register. Compare the two IDs, because they're case-sensitive.

For remote registration, CMS generates the Installation ID when you turn on **Remote Installation Registration**. The app adopts that registration identifier after enrollment. Remote registration status and the operational active state are separate. A remotely enrolled register stays inactive under the manual activation policy until an admin activates it.

For the recommended setup procedures, see [Choose a POS Register Approval Mode and Activation Method](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_pos_register_approval_mode.htm&release=264.0.0&type=5 "Use Pre-Provisioned Mode for production iOS POS registers. Compare approval modes, merchant-level and store-level QR codes, and manual or automatic remote activation to match your deployment.") and [Activate and Register an iOS POS Device](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_activate_register_ios_pos_device.htm&release=264.0.0&type=5 "Register an iOS Point of Sale (POS) device by using manual installation binding or store QR remote registration for production, or quick setup for sales demonstrations and Apple App Review. Each procedure assigns tasks to an admin and an installer.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note IP address isn't a required field for enabling the register.

## Cash Drawer Settings

  
| Setting | POS-to-Drawer Communication | Secondary Requirement |
| --- | --- | --- |
| Connected | Yes | Drawer is connected to printer |
| Disconnected | No | None (You may or may not have a physical drawer with you) |
| External URL | Yes | The API endpoint of the drawer |

## Till Management

  
| Setting | POS-to-Drawer Communication | Secondary Requirement |
| --- | --- | --- |
| Manual | Yes (associates must create and reconcile the till) |   |
| Automated | Yes (till is managed by Point of Sale's backend) |   |
| mPOS | Not Applicable | No (no concept of till management) |
| If a merchant doesn't have tills to manage |   |   |

## Connection Type

  
| Setting | Printer Connectivity |   |
| --- | --- | --- |
| ANY | You can connect the printer via any medium (Bluetooth, USB, or IP) |   |
| NONE | No printer connected |   |
| Bluetooth | Bluetooth connection between iPad and Printer |   |
| USB | Lightning cable from iPad to printer |   |
| IP | IP connection between iPad and Printer |   |

## Scanner Settings

To set a specific scanner model (Socket, Zebra, and so on), serial number, or connect type (Bluetooth or USB), you can change the settings under Scanner to do so.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important Peripheral enforcement isn't strict in iOS.

## Card Reader Settings

To use a specific Card Reader model (for example, Adyen, Square, or PayPal), serial number, or connect type (Bluetooth, USB, or IP), you can change the settings under Card Reader. Select the model of the Card Reader according to the payment terminal.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important Peripheral enforcement isn't strict in iOS.

Tap to Pay — when enabled, accepts contactless payments directly on an iPhone register.

Payment Terminal Topology—if you select 1:N, multiple POS apps can connect to the same payment terminal. This configuration isn’t supported in Bluetooth mode. This setting is also available under Store settings. Because this setting is at the register level, it overrides the Store settings.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note Integration Type was deprecated in 2024. Don't configure this field.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note IP address isn't a required field for enabling the terminal.

## Receipt Printer Settings

To use a specific receipt printer model (for example, Star or Epson), serial number, or connect type (Bluetooth, USB, or IP), you can change the settings under Receipt Printer.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important Peripheral enforcement isn't strict in iOS.

Printer Topology—if you select 1: N, multiple POS apps can connect to the same printer. This configuration isn’t supported in Bluetooth mode. This setting is also available under Store settings. Because this setting is at the register level, it overrides the Store settings.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note IP address isn't a required field for enabling the printer.

## Connect an RFID Reader

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note Only Zebra scanners are supported for RFID.

Run high-volume inventory counts without scanning barcodes. In the RFID Reader section, select the reader, model, and connection type. Then connect your RFID scanner to your register via Bluetooth. See [Zebra Scanner Support](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_zebra_scanner_support.htm&release=264.0.0&type=5 "Configure your wired or wireless Zebra scanners in the Point of Sale (POS) to make sure of accurate and efficient barcode scanning.")

.

## Enable External Peripheral Mode for Cash Drawers

1. Go to the register and scroll down to the Cash Drawer section.
2. Set the Connection Type as EXTERNAL\_PERIPHERAL.

## Additional Cash Drawer Settings

If you're using Self-Registered Approval Mode and don't want to reconfigure the registers, you can change the cash drawer's behavior.

1. Go to the register of interest and scroll down to the **Cash Drawer** section.
2. Set **Cash Drawer Mode** POS Store settings (this setting has three possible modes):
    - Disconnected Cash Drawer
        - In this mode, the cash drawer isn’t connected to the POS Register and the POS Register won’t communicate with the cash drawer. This setting prefills the cash payment prompt with the complete order amount for cash payment done from the unified cart.
    - Connected Cash Drawer
        - In this mode, the cash drawer is expected to be connected to the POS Register and the POS Register will attempt to communicate with the cash drawer during cash operations.
    - Cash Drawer Via External URL
        - In this mode, each cash drawer is assigned a specific QR code and it will be used by POS Register to scan and communicate with that cash drawer. POS Register can scan the QR code just in time for the cash handling operation.