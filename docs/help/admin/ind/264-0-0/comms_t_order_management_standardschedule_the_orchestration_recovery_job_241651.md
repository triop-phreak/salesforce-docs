---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f1a67a0b6a108c401753a21defbbf136962fe814e337c0f64f26fca5e87f66e7
title: "Order Management Standard: Schedule the Orchestration Recovery Job"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_order_management_standardschedule_the_orchestration_recovery_job_241651.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_standardschedule_the_orchestration_recovery_job_241651.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: abf6aecba0e1fbde72053619eb3d36aa6af40c6693f040d8eded9afdf36dad06
description: Once you've set the OrchestrationMode custom setting, the next step in setting up platform events is to schedule the Orchestration Recovery job from the Vlocity XOM Administration panel. You only have to do this one time.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Order Management Standard: Schedule the Orchestration Recovery Job

Once you've set the OrchestrationMode custom setting, the next step in setting up platform events is to schedule the Orchestration Recovery job from the **Vlocity XOM Administration** panel. You only have to do this one time.

Before You Begin

Edit the OrchestrationMode custom setting: See [Order Management Standard: Edit the OrchestrationMode Custom Setting](https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_standardedit_the_orchestrationmode_customsetting_241530.htm&release=264.0.0&type=5 "To switch back and forth between Platform Events mode and Batch Apex mode, you'll edit the OrchestrationMode custom setting. You can change this setting back at any time to stop using platform events. You also must follow the steps in the What's Next section of this page.")

To schedule the **Orchestration Recovery** job, follow these steps:

1. In Lightning Experience, click the App Launcher: ![Lightning App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/iom-app_launcher_icn.png)
2. Begin to type XOM Administration until **Vlocity XOM Administration** appears in the list.
3. Click **Vlocity XOM Administration**. The Vlocity XOM Administration panel opens.
4. Click the **Start** button next to **Schedule Orchestration Recovery Job**. A message appears confirming that the job is scheduled.
    
    ![The Vlocity XOM Administration panel. Note that the options in this image might look different from those in your org.​](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_admin_orch_recovery.png)

Your org is now in platform events mode and is publishing events.