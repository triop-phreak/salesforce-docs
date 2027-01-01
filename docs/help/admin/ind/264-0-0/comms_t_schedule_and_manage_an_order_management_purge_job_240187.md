---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c22b16a1de2618a5859f6cbb98dca6886bd1d5c9df520f9a0f93f948e84cb96c
title: Schedule and Manage an Order Management Purge Job
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_schedule_and_manage_an_order_management_purge_job_240187.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_schedule_and_manage_an_order_management_purge_job_240187.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 89a29971032ea15cd32d6ea22aaffdec132cdb3112e54c63fe667a742dffa36c
description: Once the purge job settings are configured, you must schedule the job from the Vlocity XOM Administration panel. You can also stop the job from there, and view its status.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Schedule and Manage an Order Management Purge Job

Once the purge job settings are configured, you must schedule the job from the Vlocity XOM Administration panel. You can also stop the job from there, and view its status.

Before You Begin, configure the settings for the job: See [Configure Settings for the Order Management Purge Job](https://help.salesforce.com/s/articleView?id=ind.comms_t_configure_settings_for_the_order_management_purge_job_240224.htm&release=264.0.0&type=5 "You have to configure the settings for the purge job before scheduling it. To do so, edit the relevant custom settings.")

1. In Lightning Experience, click the App Launcher: ![Lightning App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/iom-app_launcher_icn.png)
2. Begin to type XOM Administration until **Vlocity XOM Administration** appears in the list.
3. Click **Vlocity XOM Administration**. The Vlocity XOM Administration panel opens.
4. Click the **Schedule** button next to Orchestration Data Purge Job. The purge job is scheduled.
    
    Click the **Status** button to see details of the job, and click **Stop** to stop purge jobs from running (this button will also stop any currently running purge jobs).
    
    ![The Vlocity XOM Administration window, with a box around the Orchestration Data Purge Job list item.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_purge_xom_panel.png)