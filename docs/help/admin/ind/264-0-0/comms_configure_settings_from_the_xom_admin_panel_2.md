---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 53cb86d82d68f0595dd3dfa66451ccf6477a1e92512bdd9c447d5f8bdb109ee6
title: Configure Settings from the XOM Admin Panel
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_configure_settings_from_the_xom_admin_panel_2.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_configure_settings_from_the_xom_admin_panel_2.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5961e98c6855996b252883036cfa36fe80643f218f60289f9a328d1c6ff2c9be
description: Use the App Launcher to open the Vlocity XOM Administration panel. From there, start or schedule jobs, and manage other configurations.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Configure Settings from the XOM Admin Panel

Use the App Launcher to open the Vlocity XOM Administration panel. From there, start or schedule jobs, and manage other configurations.

1. In Lightning Experience, click the App Launcher: ![Lightning App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/iom-app_launcher_icn.png)
2. Search for, and then click, `Vlocity XOM Administration`. The Vlocity XOM Administration panel opens.
    
    ![The XOM Admin panel and options. Nothing is selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om__xom__admin__236_plus.png)
3. Depending on whether you use OM Standard (most people) or OM Plus, click either **Configure for Order Management Standard** or **Configure for Order Management Plus**.
4. Click **Start** to the right of **APPLY RECORD TYPES AND PAGE LAYOUT ASSIGNMENTS**. The page that opens allows you to assign profiles for different types of users. Do so, then click **Update**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)
    
    Note
    
    You must click **Update** after you upgrade, even if you have previously set the assignments. For more information about profile assignments, see:
5. Do one of the following steps, depending on whether you use OM Standard or Plus:
    
    - Order Management Standard only: Click **Start** to the right of **SCHEDULE FUTURE-DATED TASKS JOB**. Doing so tells Order Management Standard to check for orchestration items that have been set to process later. See [Set a Future Time for OM to Process an Orchestration Item](https://help.salesforce.com/s/articleView?id=ind.comms_t_set_a_future_time_for_om_to_process_an_orchestration_item_232269.htm&release=264.0.0&type=5 "Edit the Process After field on any callout or auto task Orchestration Item definition to have OM process that item at a specified time, rather than as soon as any prerequisite items have completed. For example, you can delay billing or cancellation of a service until the end of the month.")
    - Order Management Plus only: Click **CHECK OM PLUS ENVIRONMENT STATUS**. Doing so checks your OM Plus setup at a high level and displays a report, showing your OM Plus connection as green when the status is OK.