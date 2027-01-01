---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dba10f5d4f3985f26caaf387d7425f6a42bd05b89d724f989b7ec1f69e32c1cf
title: Refresh the Product Hierarchy Cache
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_refresh_the_product_hierarchy_cache.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_refresh_the_product_hierarchy_cache.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c15573219def0d00e5b23a9605ce47927d1c4233af487faac1216889a6a1f31c
description: After you create a product bundle, you must update the product hierarchy cache, or the new product bundle doesn't display properly in the Industries Cart.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Refresh the Product Hierarchy Cache

After you create a product bundle, you must update the product hierarchy cache, or the new product bundle doesn't display properly in the Industries Cart.

1. Build the product hierarchy data store by running the Product Hierarchy Maintenance job:
    
    1. From the App Launcher in Lightning or the + icon in Salesforce Classic, click **Vlocity CMT Administration**.
    2. Under Admin Console, click **Maintenance Jobs**.
    3. On the Maintenance Jobs page, find the PRODUCT HIERARCHY MAINTENANCE job and click **Start**. See [Product Hierarchy Maintenance](https://help.salesforce.com/s/articleView?id=ind.comms_product_hierarchy_maintenance.htm&language=en_US) about the **Delete Old Data** option.
    4. Click **OK** to accept the notification that the job may affect your org settings and items.
    
    ![An example of the Completed status for the PRODUCT HIERARCHY MAINTENANCE job](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_prodhierarchymaint1.png)
2. Populate the platform cache and the attribute cache:
    
    1. On the Maintenance Jobs page, find the REFRESH PRICEBOOK job and click **Start**.
    2. Click **OK** to accept the notification that the job may affect your org settings and items. Messages should display indicating that the job completed successfully.
    
    ![An example of the Completed status for the REFRESH PRICEBOOK job](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_prodhierarchymaint2.png)