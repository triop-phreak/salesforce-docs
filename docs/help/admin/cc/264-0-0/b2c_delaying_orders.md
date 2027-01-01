---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f19384cd876deef772a46bea7575904b1ba8473f3778b20ecaed18b4b83d9aec
title: Delay Order Exports for B2C Stores
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_delaying_orders.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_delaying_orders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a9ff0f3d7735e42fc947b4b919b9d634cfb7f28023eb899a561191983952242e
description: To await the results of asynchronous actions on an order, you can delay order exports.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Delay Order Exports for B2C Stores

To await the results of asynchronous actions on an order, you can delay order exports.

1. Set a delay time in minutes for an order export.
    1. In Business Manager, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **Site Preferences** | **Order**.
    2. On the Order Preferences page, specify the **Order Export Delay** in minutes.
    3. Specify the **Order Edit Export Delay**, which is the number of minutes to delay the order export after it's been opened for editing.
2. Implement the order export delay that you set in Business Manager.
    1. Select **Use Order Export Delay** in the ExportOrders job step.
        
        See [Job Step ExportOrders](https://salesforcecommercecloud.github.io/b2c-dev-doc/docs/upcoming/jobstepapi/html/index.html?target=jobstep.ExportOrders.html).
    2. The date after which an order can be exported is reflected in `dw.order.Order.getExportAfter()`.
        
        See [get ExportAfter](https://salesforcecommercecloud.github.io/b2c-dev-doc/docs/current/scriptapi/html/index.html?target=class_dw_order_Order.html#dw_order_Order_getExportAfter_DetailAnchor).