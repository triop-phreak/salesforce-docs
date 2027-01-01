---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 13a2f31fd86c9d2601f5e5de1e2fdbc4d8ad4b7495f0254ec44ea37caa6e4a0b
title: Attaching a Delivery Item to an IO in the Media Transparency Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_mtc_attaching_delivery_item.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_mtc_attaching_delivery_item.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a8c1b1d3429ccc9e1a5502e79a5f42d5831f3e8c9d5a7e3d70beab16a8c08a3
description: Learn how to attach a delivery item to an IO in the Media Transparency Center.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Attaching a Delivery Item to an IO in the Media Transparency Center

Learn how to attach a delivery item to an IO in the Media Transparency Center.

An IO holds financial data which together with delivery data enables recalculating media cost. In order to attribute delivery data to an IO you will need to attach delivery items to an IO.

A delivery item can be a Media Buy, Site, Campaign, Vendor or Classification. These items hold Delivery Data like Impressions, Clicks and other measurements which enables Cost Calculation.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)

Note For the MTC correlation between Delivery Items and IO's to take place correctly, you must add your Buy Data and your Delivery Data to the same Workspace.

There are two ways to add an item to an IO:

1. Add the item through the Media Transparency Center (MTC) **IO Management** sub tab .
2. Add a data stream of Buy Data into the platform with TotalConnect.

## Method 1: IO Management

In the Media Transparency Center (MTC), under the **Connect & Mix** tab, select **IO Management** and choose the IO you want to add an item to. In the **Items** section, click **Add Item**.

Then insert the appropriate key in its assigned field.

Each row should contain one combination of keys that describes a delivery item (for example. a Media Buy Key or a Site key together with a Campaign Key).

![Add item](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/mtc/mtc_add_item.png)

In the **Classification** field enter the relevant value of the Media Buy IO Classification Dimension. When adding an item based on Classification you must enter a **Campaign Key** as well.

## Method 2: TotalConnect

To connect between an IO and an Item you can add a file through the TotalConnect Connector. The file should be Dimension only and include the IO key and the relevant item key.

When uploading, the file automatically appears in the IO screen (there is no need to connect the two Data Streams with a parent-child connection).

Notes:

- If an IO's Delivery Items don't have Delivery Data for its Time period and filters, that IO is considered never to have been fulfilled in terms of Delivery, and will not be visible in a Database Query. The planned, or Buy Data, has to be matched with Measurements data in order to show up in a Widget, Report, or Pivot Table. You will be able to see the IO planned data in Media Cost Center, but not in queries.
- When you attach a Delivery Item that doesn’t bring in any Data for the relevant IO date range it will receive the 'Other' Value.