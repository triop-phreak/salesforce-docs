---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47f23c82b6a7bed804e2479c06d0ec63ba40d05f29ebef88813d06402c1c2f43
title: Receipt Printer Connection Types Register and Store Level Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_settings_receipt_printer_register_store_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_settings_receipt_printer_register_store_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2da5b6b7a316a54173b72d17d78c797e4623d3297a24bd65d873e3eb523d8e30
description: Point of Sale allows for the customization of receipt printer connection types at both the store and register level.
products:
  - Commerce
release: "264"
---
# Receipt Printer Connection Types Register and Store Level Configuration

Point of Sale allows for the customization of receipt printer connection types at both the store and register level.

## Connection Types

The receipt printer connection types allowed for configuration are:

- USB
- BTLE (bluetooth)
- IP
- AirPrint

  
| Manufacturer | Setting | Model |
| --- | --- | --- |
| Star | IP Connection | mc-Print3 |
| Star | USB Connection | mc-Print3 |
| Star | Bluetooth Connection | mPop |
| Epson | IP Connection | TM88 Models |
| Epson | Bluetooth | TM Models |
| A4 Printers | AirPrint | Most Models |

## Configure Connection at the Register Level

Select the register which you want to modify and scroll to **Receipt Printer**. Under **Connection Type**, select the type using the dropdown.

![The Receipt Printer section in Point of Sale CMS, where you select the connection type via dropdown.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_settings_config_printer_type_register.png)

## Configure Connection at the Store Level

In the **Store Settings**, search for **Printer Connection Type**. Select the connection type from the list and save your changes.

![The Printer Connection Type setting in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_settings_config_printer_type_store.png)