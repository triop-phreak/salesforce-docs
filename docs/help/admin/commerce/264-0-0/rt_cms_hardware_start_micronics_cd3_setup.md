---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de27cefcc5aac7d91dacbbb79ebe9dd07811747719e636706bd439e93ac836de
title: Set up Start Micronics CD3-1616 Cash Register
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_hardware_start_micronics_cd3_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_start_micronics_cd3_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5086488fa49e7e1ac72f23c8e26c5258f6f7776d85c5a2f82fdbd9a36e304050
description: Configure the Star Micronics CD3–1616 Cash Register to function with with your receipt printer in Point of Sale CMS.
products:
  - Commerce
release: "264"
---
# Set up Start Micronics CD3-1616 Cash Register

Configure the Star Micronics CD3–1616 Cash Register to function with with your receipt printer in Point of Sale CMS.

Prerequisites:

- Modern POS App build: 7.1.0 or later
- Platform Support: iPhone & iPad
- Offline Support: yes

## CMS Configuration

You will need to configure your cash drawer as "STAR" within our CMS. To do so, follow these steps:

Go to: **Store Management -> Register -> {Your Store} -> {Your Register} -> Edit (Pencil) -> Cash Drawer:**

1. Under **Cash Drawer -> Model: STAR**
2. Under **Cash Drawer -> Connection Type: None**
3. Under **Cash Drawer -> Cash Drawer Mode: Connected Cash Drawer**

## Ports and Cable

Printer cables aren't interchangeable, meaning you need to have the cable that came with the drawer. Also, make sure the cable is plugged into the correct device. Cables have a printer end and a drawer end.

- The cash drawer is controlled through the printer and it has to be connected to the printer.
- Connect the cash drawer with the printer as the app communicates with the drawer through the printer. The cable used on the printer side needs to be RJ11.

RJ11 Cable End labeled "Printer". This end must be connected to the printer.![RJ11 Cable End labeled "Printer](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_rj11_cable_end.png)

RJ11 Cable End labeled "CASH DRAWER". This end must connect to the Cash Register.![RJ11 Cable End labeled "CASH DRAWER"](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_rj11_cash_drawer.png)

## Set Up Star Micronics mc-Print3

1. Remove the back cover of the printer![The back of the Star Micronics Printer with the printer cable connected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_star_mc_print3.png)
2. Connected Cash Register and Printer![The cash register connected to the Star Micronics printer.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_star_micronics_mc3_register.png)

## Set Up Star Micronics mc-Print3

1. Remove the back cover of the printer![The printer cable connected to the back of the Epson TM Printer](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_epson_tm_printer_back.jpg)
2. Connected Cash Register and Printer![The cash register connected to the Epson TM Printer](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_epson_tm_connected_register_printer.jpg)

## Troubleshooting

**"Cash Drawer is already open. Please close and retry" or "Could not detect if the drawer opened"**

These reasons can falsely prompt this error message in POS:

- RJ11 Cable has been incorrectly installed. RJ11 Cable End labeled "Printer" must connect to the printer and the cable end labeled "Cash Drawer" must connect to the cash drawer.
- In the CMS, the cash drawer model configured for the register doesn't match the cash drawer used.
    
    - Go to: **Store Management -> Register -> {Your Store} -> {Your Register} -> Edit (Pencil).**
    - Under **Cash Drawer -> Model -> STAR**.
- Faulty cash drawer spring plunger. This mechanism detects if the drawer is closed and pushes it open. Attempt swapping with a cash drawer, which is known to work properly.