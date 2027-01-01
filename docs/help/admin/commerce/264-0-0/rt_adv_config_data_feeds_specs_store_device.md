---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b6bd069c9396fbb272b2313a7c815c5d3eadf6d86ba8e3d340153d997b9d5b6
title: Store Device Feed
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_adv_config_data_feeds_specs_store_device.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_specs_store_device.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff9ad502338dab89e920596fedc3b55e05fb0940ab0181d097dea6b30918a9db
description: The Point of Sale store device feed is used to load all printer MAC addresses and device names that are used in a store.
products:
  - Commerce
release: "264"
---
# Store Device Feed

The Point of Sale store device feed is used to load all printer MAC addresses and device names that are used in a store.

## Format

The feed formats are CSV (comma-separated), TSV (tab-separated), and PSV (pipe separated).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important All feed files should be saved in a UTF-8 (not to be confused with UTF-8 with BOM) format else you receive an error during upload.

## Frequency

Once a month.

## Content

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col> <col> <col> <col> <col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Field Name</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>CMS Field Display Name</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Mandatory</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Description</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Data Type</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Sample Data</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Location ID</td><td class="slds-cell-wrap" style="vertical-align:top;">store_code</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td><td class="slds-cell-wrap" style="vertical-align:top;">The unique store identifier.</td><td class="slds-cell-wrap" style="vertical-align:top;">Number</td><td class="slds-cell-wrap" style="vertical-align:top;">2036</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">MacAddress</td><td class="slds-cell-wrap" style="vertical-align:top;">device_mac_address</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td><td class="slds-cell-wrap" style="vertical-align:top;">The MAC address of the device.</td><td class="slds-cell-wrap" style="vertical-align:top;">String</td><td class="slds-cell-wrap" style="vertical-align:top;">23:A3:12:54:13:9S</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Name</td><td class="slds-cell-wrap" style="vertical-align:top;">device_name</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td><td class="slds-cell-wrap" style="vertical-align:top;">The name of the device.</td><td class="slds-cell-wrap" style="vertical-align:top;">String</td><td class="slds-cell-wrap" style="vertical-align:top;">Printer on Register 1</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important n the initial file upload, the required Target Fields (denoted by an asterisk) must be mapped so they can be available as columns. However, they don’t need to have values and just need to line up with the schema.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_example.png)

Example

Fxample feed: [Store\_Device.csv](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/Store_Device.csv)