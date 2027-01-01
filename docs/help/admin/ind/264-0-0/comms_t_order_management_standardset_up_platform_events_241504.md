---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 522ff383c35e4c4c99ec2818178ea6f09f2a1ad54da748e6cfe228c2cb4a1d14
title: "Order Management Standard: Set Up Platform Events"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_order_management_standardset_up_platform_events_241504.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_standardset_up_platform_events_241504.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f258db400ba51c42f1cfc3db0c4a70fa2aa39b9895750408abee7b1d72a6f02a
description: If you aren't already using Platform Events, and you want to, then you'll first configure the platform event settings, then schedule the Orchestration Recovery job. For certain versions of OM, there's one extra step, as explained in the following steps.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Order Management Standard: Set Up Platform Events

If you aren't already using Platform Events, and you want to, then you'll first configure the platform event settings, then schedule the Orchestration Recovery job. For certain versions of OM, there's one extra step, as explained in the following steps.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note

Platform Events is already set up by default for new installations (not upgrades) of the Spring '21 release or more recent. If that's you, then you don't need to follow these steps, unless you specifically changed away from Platform Events some time after installation.

Follow the steps in this order:

1. All versions of OM: [Order Management Standard: Edit the OrchestrationMode Custom Setting](https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_standardedit_the_orchestrationmode_customsetting_241530.htm&release=264.0.0&type=5 "To switch back and forth between Platform Events mode and Batch Apex mode, you'll edit the OrchestrationMode custom setting. You can change this setting back at any time to stop using platform events. You also must follow the steps in the What's Next section of this page.")
2. OM versions earlier than fall '19: [Order Management Standard before Fall '19: Set Platform Events to Publish After Commit](https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_standard_before_fall19set_platform_events_to_publishafter_commit_241613.htm&release=264.0.0&type=5 "To use platform events with an Order Management version before fall '19, verify that platform events is set to publish after commit.")
3. All versions of OM: [Schedule the Orchestration Recovery jobOrder Management Standard: Schedule the Orchestration Recovery Job](https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_standardschedule_the_orchestration_recovery_job_241651.htm&release=264.0.0&type=5 "Once you've set the OrchestrationMode custom setting, the next step in setting up platform events is to schedule the Orchestration Recovery job from the Vlocity XOM Administration panel. You only have to do this one time.").

- **[Order Management Standard: Edit the OrchestrationMode Custom Setting](https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_standardedit_the_orchestrationmode_customsetting_241530.htm&release=264.0.0&type=5)**  
    To switch back and forth between Platform Events mode and Batch Apex mode, you'll edit the OrchestrationMode custom setting. You can change this setting back at any time to stop using platform events. You also must follow the steps in the What's Next section of this page.
- **[Order Management Standard before Fall '19: Set Platform Events to Publish After Commit](https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_standard_before_fall19set_platform_events_to_publishafter_commit_241613.htm&release=264.0.0&type=5)**  
    To use platform events with an Order Management version before fall '19, verify that platform events is set to publish after commit.
- **[Order Management Standard: Schedule the Orchestration Recovery Job](https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_standardschedule_the_orchestration_recovery_job_241651.htm&release=264.0.0&type=5)**  
    Once you've set the OrchestrationMode custom setting, the next step in setting up platform events is to schedule the Orchestration Recovery job from the **Vlocity XOM Administration** panel. You only have to do this one time.