---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0998138ab14e62ba3d9ddc8ba5c6621ee85030a954cef21bd9573da04aa5852b
title: Migrate inventory items and fulfillment request lines to JSONAttribute v2
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/order_mgmt_migrate_inventory_items_and_fulfillment_request_lines_to_jsonattribute_v2.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.order_mgmt_migrate_inventory_items_and_fulfillment_request_lines_to_jsonattribute_v2.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ecddd6dffb691833471d965b4149ba70427d5b97169a786478764d8dc13f989d
description: If there are any inventory items or fulfillment request lines using the JSONAtrribute v1, you can migrate them to the JSONAttribute v2. The JSONAtrribute v2 provides multiple performance and storage enhancements to the technical products data model.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Migrate inventory items and fulfillment request lines to JSONAttribute v2

If there are any inventory items or fulfillment request lines using the JSONAtrribute v1, you can migrate them to the JSONAttribute v2. The JSONAtrribute v2 provides multiple performance and storage enhancements to the technical products data model.

If your org hasn't yet been set up to use the JSONAttribute v2, or you haven't added the AttributesModel custom setting, see [JSONAttribute v2 Support in Industries Order Management](https://help.salesforce.com/s/articleView?id=ind.order_mgmt_jsonatrribute_v2_support_in_industries_order_management.htm&release=264.0.0&type=5 "The JSONAttribute v2 attribute model improves performance and storage for technical product data. In Industries Order Management patch release 240.10 and later, you can add a custom setting so that new orders use v2. From the same release, you can also migrate existing inventory items and fulfillment request lines from v1 to v2. Configure Communications, Media, and Energy (CME) Configure, Price, Quote (CPQ) and Industries Order Management to use the same attribute model.").

1. Open the XOM Administration panel (see [Open the XOM Administration Panel](https://help.salesforce.com/s/articleView?id=ind.comms_t_the_vlocity_xom_administration_panel_242653.htm&release=264.0.0&type=5 "The Industries XOM Administration panel provides a single interface to perform many upgrade and maintenance tasks for Industries Order Management. This page describes the main options on the panel and how they work.")).
2. In the XOM Administration panel, click **View and Manage Migration Configurations**.
    
    ![XOM Administration Panel with View and Manage Migration Configuration highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om-migratev2_btn_xomadmin.png)
    
    The section expands to show the JSONAtrribute v2 migration options.
3. In the **Select Records for Migration** section, select the check box of the records you want to migrate. You can only migrate inventory items or fulfillment request lines one at a time.
4. In the **Batch Size** field, enter a batch size value. We recommend a minimum size of 200 at a time. Smaller batch sizes can take longer but are less error prone.
5. Click **Start**.

The migration job starts. When finished, a message appears at the top of the page telling you whether the migration job was successful or unsuccessful. If the job was unsuccessful, try entering a smaller batch size, and try again. Repeat steps 3 to 5 for every batch you want to migrate.