---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b71feb27371ede4e07829fdab40f181bd541cea6587915258e832ca08279fb43
title: Add Connect Repository Button to VCS Layout
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_upgrade_update_vcs_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_upgrade_update_vcs_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 67b8cc96388969d8ebdb16f2decab8da26a63e1b41b31775549dc579c79149a0
description: If you upgraded from a previous version of DevOps Center, the Connect Repository button doesn’t always show up in the Source Control System (VCS) page layout. This button is required when initially setting up a source control system vendor, such as Bitbucket.
products:
  - Salesforce Platform
release: "264"
---
# Add Connect Repository Button to VCS Layout

If you upgraded from a previous version of DevOps Center, the Connect Repository button doesn’t always show up in the Source Control System (VCS) page layout. This button is required when initially setting up a source control system vendor, such as Bitbucket.

1. In Setup, find and select **Object Manager**.
2. Find and click **Source Control System** (sf\_devops\_Vcs\_\_c).
3. From Page Layouts, click **Vcs Layout**.
4. From the side panel, click **Mobile & Lightning Actions**, then locate the Connect Repository button tile.
    
    ![Page Layout with Mobile & Lightning Actions highlighted on left side panel, and Connect Repository button highlighted in right panel.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center_setup-264-0-0-production-enus/308a6233-ce3c-4fbd-9e2a-df8ba0305afc/devops_center_setup/images/connect_repo_btn_pre_drop.png)
5. Under Salesforce Mobile and Lightning Experience Actions, drop the Connect Repository button tile at the beginning of the list.
    
    ![Page Layout with Connect Repository button placed at beginning of the list under Salesforce Mobile and Lightning Experience section.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center_setup-264-0-0-production-enus/308a6233-ce3c-4fbd-9e2a-df8ba0305afc/devops_center_setup/images/connect_repo_btn_post_drop.png)
    
    If you don’t see a list or the red No Symbol icon appears when you attempt to drag the tile, click the **Override the Predefined Actions** link to make the section editable. The text link is “override the global publisher layout” when the page layout is editable.
6. Save your changes.