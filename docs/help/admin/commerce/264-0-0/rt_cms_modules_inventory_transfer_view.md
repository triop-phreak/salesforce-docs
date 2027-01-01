---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b9aefdc3a34bc55706a851ff8f2d65a747f93a0629b61262c28c0e3b43f94c85
title: CMS - Inventory Transfer View
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_modules_inventory_transfer_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_inventory_transfer_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bbd12da62ab8a9745a6a993badc088046f822ac52687755ad74608ada5e104c1
description: View current and past transfers in Point of Sale CMS to monitor inventory flow.
products:
  - Commerce
release: "264"
---
# CMS - Inventory Transfer View

View current and past transfers in Point of Sale CMS to monitor inventory flow.

This article will describe how to view current and past inventory transfers on the CMS. For the Inventory View feature on the POS app, see [Inventory Transfer Feature](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_reports_view_inventory_transfer_history.htm&release=264.0.0&type=5 "Access a list of Store-to-Store, Corporate, and Return to Vendor (RTV) transfers in the Point of Sale (POS) app.").

1. Go to **Inventory > Transfer Report**.
2. Select your query parameters:
    
    - **Status** - This field allows you to filter by one or more statuses (for example Open, Completed, In Progress, and so on).
    - **From** - The beginning date time.
    - **To** - The end date time.
    - **Transfer Types** — This field allows you to filter by one or more transfer types (for example Store to Store, Blind Receive, Return to Vendor, and so on).
    - **From Locations** — This field allows you to filter by one or more source locations (that is, Store, Warehouse, and so on).
    - **To Locations** — This field allows you to filter by one or more destination locations (that is, Store, Warehouse, and so on).
    - **Transfer ID** — This field allows you to search for a particular transfer ID. The transfer ID is a value that looks similar to 76e4462b-e857-4506-b685-d407ac528a73.
3. Select **Search**.