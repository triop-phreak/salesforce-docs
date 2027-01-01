---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae22f6610fd0345eae512111bec00163add2340ab04039a10865cbe89afccdac
title: Add View in DevOps Center Button to Work Item Layout
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_upgrade_update_work_item_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_upgrade_update_work_item_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fab5b1e238fac6b7fabd0095b827e662fa0d70e78df9776458a2a2c9468daa2d
description: If you upgraded from a previous version of DevOps Center, the View in DevOps Center button doesn’t always show up in the Work Item page layout. If this navigational button is missing, add it back so you can easily navigate between the Lightning Experience record pages and the DevOps Center app when creating work items. You can alternatively access the DevOps Center app using App Launcher.
products:
  - Salesforce Platform
release: "264"
---
# Add View in DevOps Center Button to Work Item Layout

If you upgraded from a previous version of DevOps Center, the View in DevOps Center button doesn’t always show up in the Work Item page layout. If this navigational button is missing, add it back so you can easily navigate between the Lightning Experience record pages and the DevOps Center app when creating work items. You can alternatively access the DevOps Center app using App Launcher.

1. In Setup, find and select **Object Manager**.
2. Find and click **Work Item** (sf\_devops\_Work\_Item\_\_c).
3. From Page Layouts, click **Work Item Layout**.
4. From the side panel, click **Mobile & Lightning Actions**, then locate the View in DevOps Center button tile.
    
    ![Page Layout with Mobile & Lightning Actions highlighted on left side panel, and View in DevOps Center button highlighted in right panel.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center_setup-264-0-0-production-enus/308a6233-ce3c-4fbd-9e2a-df8ba0305afc/devops_center_setup/images/work_item_layout_btn_pre_drop.png)
5. Under Salesforce Mobile and Lightning Experience Actions, drop the View in DevOps Center button tile at the beginning of the list.
    
    ![Page Layout with View in DevOps Center button placed at beginning of the list under Salesforce Mobile and Lightning Experience section.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center_setup-264-0-0-production-enus/308a6233-ce3c-4fbd-9e2a-df8ba0305afc/devops_center_setup/images/work_item_layout_btn_post_drop.png)
6. Save your changes.