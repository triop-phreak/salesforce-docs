---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be4e268552f4cf80cb213809dd647f69a6b8c2f45a164950972bc7c86c88cd57
title: Schedule the Integration Retry Job in Order Management Standard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_schedule_the_integration_retry_job_in_order_management_standard_237098.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_schedule_the_integration_retry_job_in_order_management_standard_237098.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac8234ae43529f070d770e7ce7410f439dcfbe471a2a9606e71f4ba5aaf8abf9
description: Start the Schedule Integration Retry Job from the Vlocity Order Management Admin Panel. After you've scheduled this job, it runs according to its custom settings. This job is relevant to retrying failed callouts, as well as moving a system interface to Online status.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Schedule the Integration Retry Job in Order Management Standard

Start the **Schedule Integration Retry Job** from the Vlocity Order Management Admin Panel. After you've scheduled this job, it runs according to its custom settings. This job is relevant to retrying failed callouts, as well as moving a system interface to **Online** status.

Before You Begin

- [Order Management Standard: Set Up Platform Events](https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_standardset_up_platform_events_241504.htm&release=264.0.0&type=5 "If you aren't already using Platform Events, and you want to, then you'll first configure the platform event settings, then schedule the Orchestration Recovery job. For certain versions of OM, there's one extra step, as explained in the following steps.")

1. In Lightning Experience, click the App Launcher: ![Lightning App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/iom-app_launcher_icn.png)
2. Begin to type XOM Administration until **Vlocity XOM Administration** appears in the list.
3. Click **Vlocity XOM Administration**. The Vlocity XOM Administration panel opens.
    
    ![The XOM Admin panel and options. Nothing is selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om__xom__admin__236_plus.png)
4. To the right of **Schedule Integration Retry Job**, click **Start**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)
    
    Note
    
    You can edit the default settings for the Integration Retry job in the Custom Settings. See [Custom Settings for Integration Retry and System Interface Online Mode](https://help.salesforce.com/s/articleView?id=ind.comms_t_custom_settings_for_integration_retry_and_system_interface_onlinemode_237156.htm&release=264.0.0&type=5 "Order Management allows you to change the default settings for the job that retries callouts, or takes them online when you set their system interface online. The same job does both things, so changing the setting affects them both.")

The **Schedule Integration Retry Job** is running.

If you're setting up a retry policy: [Configure an Integration Retry Policy](https://help.salesforce.com/s/articleView?id=ind.comms_t_configure_an_integration_retry_policy_236970.htm&release=264.0.0&type=5 "You can create a policy to control how orchestration items retry failed callouts to fulfillment systems. This step shows how to configure a policy that you've already enabled in the custom record type settings.")