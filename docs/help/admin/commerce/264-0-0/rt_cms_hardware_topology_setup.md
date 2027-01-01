---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6f46be08e83335bd13ea8c24d72a7e8787dab85098edcefd26affbce985dada
title: Hardware Topology Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_hardware_topology_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_topology_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3316214d982cc625b055b01b013647fae64408f2b12ab134a0757859e50a9d1c
description: Point of Sale's Printer and Payment Terminal Topology allows you to determine whether the application is paired with a printer or payment terminal one-to-one (1:1) for an extended period of functionality or whether it's one-to-many (1:N) where it is prompted each time to select the device to use.
products:
  - Commerce
release: "264"
---
# Hardware Topology Setup

Point of Sale's Printer and Payment Terminal Topology allows you to determine whether the application is paired with a printer or payment terminal one-to-one (1:1) for an extended period of functionality or whether it's one-to-many (1:N) where it is prompted each time to select the device to use.

## Configuring Printer Topology - 1:1

Select the printer you want to pair and print for an extended session at the merchant or register level in Point of Sale CMS.

### Merchant Level

1. Go to **Store Management > Store Settings > Store register**.
2. Under **Retrieve Current Printer Topology For Merchant**, select "1:1". ![Select 1:1 for Printer Topology on the Store Register screen](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_printer_topology_1_1_merchant.png)

### Register Level

1. Go to **Store Management > Registers**.
2. Select a store from the dropdown.
3. Edit a register.
4. Go to **Receipt Printer > Printer Topology** and select "1:1". ![Set 1:1 for Printer Topology at the Register level](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_printer_topology_1_1_register.png)

### POS App Flow

The 1:1 topology lets you select the printer you want to pair and print for an extended session. If you don't have a printer initially, you'll still be prompted to select a printer at the beginning of the session. If printing a receipt or completing a cash transaction, this dedicated printer will be used. In the Device Manager screen, look for all the printers on the network that are available. For 1:1 pairing, you can select your printer from here.

![1:1 Printer Topology setup in the POS app](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_pos_app_1_1_printer.png)

## Configuring Printer Topology - 1:N

Select a printer each time the POS app does any printer-related functionality at the merchant or register level in Point of Sale CMS.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note Note: 1:N configuration is not supported if connecting via Bluetooth.

### Merchant Level

1. Go to **Store Management > Store Settings > Store register**.
2. Under **Retrieve Current Printer Topology For Merchant**, select "1:N". ![Set 1:N for Printer Topology at the Merchant Level](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_config_printer_1_n_merchant.png)

### Register Level

1. Go to **Store Management > Registers**.
2. Select a store from the dropdown.
3. Edit a register.
4. Go to **Receipt Printer > Printer Topology** and select "1:N". ![Set 1:N for Printer Topology at the Register Level](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_1_n_printer_register.png)

### POS App Flow

If printing a receipt or completing a cash transaction, you'll be presented with a list of printers that have been discovered on your network. Select your printer (denoted by a check mark) and tap **Confirm**. After you select a printer, it’s auto-selected on subsequent flows.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note Note: In a 1:N setup, devices can still see all printers on the floor, including printers connected in 1:1 modes.

![View how 1:N mode functions in the POS app for Printer Topology](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_1_n_printer_topology_app.png)

## Configuring Payment Terminal Topology - 1:1

Select the payment terminal you want to pair and use it for an extended session. Configure the setup at the merchant or register level in Point of Sale CMS.

### Merchant Level

1. Go to **Store Management > Store Settings > Store register**.
2. Under **Retrieve Current Payment Topology For Merchant**, select "1:1"![Set 1:1 topology for Merchant Level](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_payment_term_1_1_merchant.png)

### Register Level

1. Go to **Store Management > Registers**.
2. Select a store from the dropdown.
3. Edit a register.
4. Go to **Receipt Printer > Payment Terminal Topology** and select "1:1". ![Set 1:1 topology for Register level](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_payment_terminal_1_1_register.png)

### POS App Flow

1:1 topology lets you select the payment terminal you want to pair and use for an extended session. If you don't have a payment terminal initially, you'll still select a device at the beginning of the session. If selecting pay by card, this dedicated payment terminal is used.

In the **Device Manager** screen, look for all the payment terminals on the network that are available. For 1:1 pairing, you can select your payment terminal from here.

![1:1 Topology for Payment Terminals in POS App](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_payment_term_1_1_pos_app.png)

## Configuring Payment Terminal Topology - 1:N

Select a payment terminal each time the application does any payment terminal-related functionality at the merchant or register level in Point of Sale CMS.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note Note: 1:N configuration is not supported if connecting using Bluetooth and the POS app is in offline mode.

### Merchant Level

1. Go to **Store Management > Store Settings > Store register**.
2. Under **Retrieve Current Payment Topology For Merchant**, select "1:N". ![Set 1:N topology for Payment Terminals at the Merchant Level](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_payment_terminal_1_n_merchant.png)

### Register Level

1. Go to **Store Management > Registers**.
2. Select a store from the dropdown.
3. Edit a register.
4. Go to **Receipt Printer > Payment Terminal Topology** and select "1:N". ![Set 1:N topology for Payment Terminals at the Register Level](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_payment_terminal_1_n_register.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note Note: If the POS app switches to offline, the payment topology will behave as if it's set to 1:1. If it switches back to online, it restores the 1:N behavior. The selected payment terminal is only preserved in 1:1 topology.

### POS App Flow

If an order is being paid with a card, you'll receive a list of terminals that have been discovered on your network. Select your terminal (denoted by a check mark) and tap **Confirm**. After you select a payment terminal, it'll be auto-selected on subsequent flows.![The POS App flow for Payment Terminals using 1:N topology](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_payment_terminal_1_n_pos_app.png)