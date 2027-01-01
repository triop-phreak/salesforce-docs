---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad3eb23d10efe5be6e72b213abf45d7350246488342792d7d37949a0bd89bed2
title: "Order Management Standard: Edit the OrchestrationMode Custom Setting"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_order_management_standardedit_the_orchestrationmode_customsetting_241530.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_standardedit_the_orchestrationmode_customsetting_241530.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0390c67f839f6598524c19fb23632d262d9377e6cacfbbc1a84d070b9a8186b2
description: To switch back and forth between Platform Events mode and Batch Apex mode, you'll edit the OrchestrationMode custom setting. You can change this setting back at any time to stop using platform events. You also must follow the steps in the What's Next section of this page.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Order Management Standard: Edit the OrchestrationMode Custom Setting

To switch back and forth between Platform Events mode and Batch Apex mode, you'll edit the OrchestrationMode custom setting. You can change this setting back at any time to stop using platform events. You also must follow the steps in the What's Next section of this page.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note

New customers who have never installed any version older than Spring '21 are already using Platform Events unless you've switched to Batch Apex mode. You can switch to Batch Apex mode by following these instructions.

To edit OrchestrationMode custom setting, follow these steps:

1. If you're going to start using platform settings, then allocate memory to the following partition before continuing to the following steps: `vlocity_cmt_OrchestrationItems`
2. Click the Settings gear icon, then click Setup.
    
    ![An image of the Setup button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om-setup_btn_setup_sel.png)
3. In the **Quick Find** field, type Custom Settings, then click **Custom Settings**.
4. In the **Custom Settings** page, find **XOMSetup** and click the **Manage** link next to it. If you don't see XOMSetup, then click the **X** from among the letters at the top of the screen to filter out most of the options.
    
    ![The Custom Settings screen, with arrows pointing to the X navigation aid and the XOMSetup list item.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/ompl_xom_setup.png)
5. Set the value for **OrchestrationMode**.
    1. In the list, click the **Edit** button next to **OrchestrationMode**.
        
        ![The Custom Settings page, highlighting OrchestrationMode.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_orch_mode.png)
    2. Change the value to PlatformEvents, then click **Save**. (If you want to stop using platform events, then change the value to BatchApex.
6. Set or verify the following XOMSetup properties. For each item in the list below, check the **Value** column to make sure that it's the value that you want. If it doesn't, then click that property's **Edit** link to edit the value.
    
    - **OrchestrationCacheEnabled**
        
        - _Spring '20 release and later_: This setting is obsolete and you can ignore it.
        - _Winter '19 release_: Set the value to `true`.
    - **OrchestrationRecoveryJobBatchSize**: The size of the retry batch. Default is 50, which is the maximum allowed size due to SFDC calls per transaction limit.
    - **OrchestrationRecoveryWaitPeriodMins**: The time in minutes to wait until throttled items are picked up by recovery jobs for retry action. The default is 60 minutes.

- If your version of Order Management _older than fall '19_, then set Platform Events to Publish After Commit. See [Order Management Standard before Fall '19: Set Platform Events to Publish After Commit](https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_standard_before_fall19set_platform_events_to_publishafter_commit_241613.htm&release=264.0.0&type=5 "To use platform events with an Order Management version before fall '19, verify that platform events is set to publish after commit.")
- If your version of Order Management is _more recent than fall '19_, then schedule the recovery job: See [Order Management Standard: Schedule the Orchestration Recovery Job](https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_standardschedule_the_orchestration_recovery_job_241651.htm&release=264.0.0&type=5 "Once you've set the OrchestrationMode custom setting, the next step in setting up platform events is to schedule the Orchestration Recovery job from the Vlocity XOM Administration panel. You only have to do this one time.")