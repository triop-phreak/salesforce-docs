---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 35b6b5668e24a3c794dda5551225b92b2d5be887c8fd9bffbf1e17cf627fb1d1
title: "OM Standard Only: Run XOMPopulateMainOrderItemIDBatchJob"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_om_standard_only__run_xompopulatemainorderitemidbatchjob.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_om_standard_only__run_xompopulatemainorderitemidbatchjob.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 72bff7d902637d1c9b849982fb0cf12238bd9f7e6be91c206bc591b71d9ac977
description: This job improves Order Management performance.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# OM Standard Only: Run XOMPopulateMainOrderItemIDBatchJob

This job improves Order Management performance.

Run this job from the Debug menu in the Developer Console, as in the following steps:

1. Click the gear icon, then click **Developer Console**.
    
    ![The Developer Console menu item.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_developer_con_btn.png)
2. From the **Debug** menu, select **Open Execute Anonymous Window**.
    
    ![The Debug menu, with the Open Execute Anonymous Window option highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_developer_debug_menu.png)
3. Replace whatever is in the window with the following text, then click **Execute**.
    
    ```
    vlocity_cmt.XOMPopulateMainOrderItemIDBatchJob populate = new vlocity_cmt.XOMPopulateMainOrderItemIDBatchJob('Draft', 1000);
    ID batchProcessId = Database.executeBatch(populate);
    ```
    
    ![The Enter Apex Code window, with the Execute button highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_developer_debug.png)
    
    The script runs and you can move on the next step.