---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f92a539345fdd082af81a9b8ccc6be1fa3e665f46421fbbee5cb03abe9b3022b
title: LAN Setup for Adyen Card Reader and Star Printer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_hardware_lan_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_lan_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 146df419aaaa242a18f75997ddc184658bbdd55a8a0fc50f45d43eafee21bdb3
description: The Point of Sale platform supports fully wired LAN—ethernet-connected networking setups for the Modern Point of Sale system.
products:
  - Commerce
release: "264"
---
# LAN Setup for Adyen Card Reader and Star Printer

The Point of Sale platform supports fully wired LAN—ethernet-connected networking setups for the Modern Point of Sale system.

## How It Works

In a traditional configuration, the card reader and the printer communicate directly with the iOS device. When setup to communicate over LAN, the devices communicate through the router. The router is the intermediary between the printer and card reader when they communicate with the iOS device.![A LAN setup diagram showing connection among a Wi-Fi connection, a new IP connection, Point of Sale, and Ayden.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_lan_network_diagram.png)

## Hardware

There's additional hardware required to complete the setup beyond the card reader and printer. Get a connector device to connect the iPad to the network through ethernet. You also require three ethernet cables to connect the printer, the card reader, and the iPad. Finally, you need a router that can accommodate all these incoming connections.

## Connector

For the connector, buy a device that plugs into the iOS device through the Lightning or USB-C connector that has a connector port for an ethernet cable.![A USB-C device to plug into an iOS device for LAN connections.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_lan_connector.jpg)

## Adyen

- On the Adyen device, remove the back panel.![The back panel of an Ayden device.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_ayden_back.jpg)
- After the back panel is removed, find the port which you can plug the device into. This is located next to the USB slot.![The LAN cable plug next to the USB slot on an Ayden device.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_lan_port.jpg)
- Plug the cable in:![The LAN cable plugged in to the Ayden deice properly.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_ayden_lan_cable_connected.jpg)
- Put the cover back on the device to prevent any removal of the physical cables.

## Star Printer

The iOS device must also be plugged into the router with the Ethernet cable using the connector device that plugs into the Lightning port / USB-C port at the bottom of the device. After it is plugged in, the cable can light up to indicate an active connection. Make sure that the iOS device is communicating through the LAN cable. Go to your device's settings and make sure the Ethernet setting is toggled on. You may also want to turn off Wi-Fi.![The LAN connector outlet on a Star printer for use with a payment terminal when in an LAN setup.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_harfware_star_printer_lan_connection.jpg)