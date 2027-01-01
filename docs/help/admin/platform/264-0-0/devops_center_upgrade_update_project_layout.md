---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dae3bd09a223d4f9bda07edcbd8d4bd8852da339d74673f335261f74a4dbbbdb
title: Add View in DevOps Center Button to Project Layout
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_upgrade_update_project_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_upgrade_update_project_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d3ecb8827971777a43f4b39ee2ad04ab30d9eadac2ef2efa7da5318df9aa339
description: If you upgraded from a previous version of DevOps Center, the View in DevOps Center button doesn’t always show up in the Project page layout. If this navigational button is missing, add it back so you can easily navigate between the Lightning Experience record pages and the DevOps Center app when creating projects. You can alternatively access the DevOps Center app using App Launcher.
products:
  - Salesforce Platform
release: "264"
---
# Add View in DevOps Center Button to Project Layout

If you upgraded from a previous version of DevOps Center, the View in DevOps Center button doesn’t always show up in the Project page layout. If this navigational button is missing, add it back so you can easily navigate between the Lightning Experience record pages and the DevOps Center app when creating projects. You can alternatively access the DevOps Center app using App Launcher.

1. In Setup, find and select **Object Manager**.
2. Find and click **Project** (sf\_devops\_Project\_\_c).
3. From Page Layouts, click **Project Layout**.
4. From the side panel, click **Mobile & Lightning Actions**, then locate the View in DevOps Center button tile.
    
    ![Page Layout with Mobile & Lightning Actions highlighted on left side panel, and View in DevOps Center button highlighted in right panel.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center_setup-264-0-0-production-enus/308a6233-ce3c-4fbd-9e2a-df8ba0305afc/devops_center_setup/images/project_layout_view_btn_pre_drop.png)
5. Under Salesforce Mobile and Lightning Experience Actions, drop the View in DevOps Center button tile at the beginning of the list.
    
    ![Page Layout with View in DevOps Center button placed at beginning of the list under Salesforce Mobile and Lightning Experience section.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center_setup-264-0-0-production-enus/308a6233-ce3c-4fbd-9e2a-df8ba0305afc/devops_center_setup/images/project_layout_view_btn_post_drop.png)
    
    If you don’t see a list or the red No Symbol icon appears when you attempt to drag the tile, click the **Override the Predefined Actions** link to make the section editable. The text link is “override the global publisher layout” when the page layout is editable.
6. Save your changes.