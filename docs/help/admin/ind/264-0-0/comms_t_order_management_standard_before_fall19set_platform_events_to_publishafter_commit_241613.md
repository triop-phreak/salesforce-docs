---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c23f5cfb0a2b911e7c1d6e0f627046545b5ddd6d56c8ec3ae4e6eb7c515e3f9
title: "Order Management Standard before Fall '19: Set Platform Events to Publish After Commit"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_order_management_standard_before_fall19set_platform_events_to_publishafter_commit_241613.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_standard_before_fall19set_platform_events_to_publishafter_commit_241613.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 195c366aebb260b0778636f94f1475c3f4b945141eb65b15f293825560ec6b2d
description: To use platform events with an Order Management version before fall '19, verify that platform events is set to publish after commit.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Order Management Standard before Fall '19: Set Platform Events to Publish After Commit

To use platform events with an Order Management version before fall '19, verify that platform events is set to publish after commit.

Before You Begin

Edit the OrchestrationMode custom setting: See [Order Management Standard: Edit the OrchestrationMode Custom Setting](https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_standardedit_the_orchestrationmode_customsetting_241530.htm&release=264.0.0&type=5 "To switch back and forth between Platform Events mode and Batch Apex mode, you'll edit the OrchestrationMode custom setting. You can change this setting back at any time to stop using platform events. You also must follow the steps in the What's Next section of this page.")

To verify or set platform events to publish after commit, follow these steps:

1. Go to Platform Events: in the **Quick Find** field, type Platform Events, and then click the **Platform Events** link. The Platform Events page opens.
2. Click the link to edit OrchestrationEvent.
3. Set the publish behavior to **Publish After Commit** and then click **Save**.
    
    ![The OrchestrationEvent platform event with Publish After Commit selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/ompl_plat_events_publish.png)
    
    The change takes effect after about five minutes.

[Order Management Standard: Schedule the Orchestration Recovery Job](https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_standardschedule_the_orchestration_recovery_job_241651.htm&release=264.0.0&type=5 "Once you've set the OrchestrationMode custom setting, the next step in setting up platform events is to schedule the Orchestration Recovery job from the Vlocity XOM Administration panel. You only have to do this one time.")