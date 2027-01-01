---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ca5621c59f97f8b3972551ba0acf32acd7cda9cffab642534d8b7f8b9f8923e
title: Work with Agentforce Scheduling Supervisor View for Field Service in the Legacy Agentforce Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_agentforce_supervisor_view_work_in_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_agentforce_supervisor_view_work_in_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e633b24888691fa03e90a6a99c03868ab26711c2e755308fce0eb35b135e2bb
description: View real-time scheduling conversations to track scheduling requests and escalations.
products:
  - Field Service
release: "264"
---
# Work with Agentforce Scheduling Supervisor View for Field Service in the Legacy Agentforce Builder

View real-time scheduling conversations to track scheduling requests and escalations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Field Service and Foundations. Also available with <strong>Einstein 1 Field Service</strong> Edition or <strong>Agentforce 1 Field Service</strong> Edition.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note Agentforce Scheduling Supervisor View is available only when the Field Service Managed Package is installed.

1. From the Classic Dispatch Console, click the **Agentforce Scheduling Supervisor View** icon ![Agentforce Scheduling Supervisor View Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_agentforce_supervisor_view_icon.png). Or, from the App Launcher, find and select **Agentforce Scheduling Supervisor View**.
    
    ![Agentforce Scheduling Supervisor View](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_agentforce_supervisor_view.png)
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_tip.png)
    
    Tip Add the Agentforce Scheduling Supervisor View tab to your app’s navigation bar through the App Manager in Setup.
2. In the Live Conversations tab, track all active and pending conversations. In this tab, you can track scheduling requests and customer responses. Conversations that were initiated by internal users and are pending longer than the time defined by your Salesforce admin are moved to the Escalated Conversations tab.
3. In the Escalated Conversations tab, track all escalated conversations that require the intervention of a representative. In this tab, you can track conversations that were escalated for these reasons:
    
    - Customers asked to speak to a representative.
    - Agents couldn’t perform certain tasks.
    - Conversations that were initiated by internal users are pending longer than the time defined by your Salesforce admin.
    
    In these cases, you can step in and take over escalations. Omni-Channel also notifies you of any real-time escalations.
4. In the Completed Conversations tab, track all completed conversations. In this tab, you can track conversations that were completed by agents to make sure that tasks were completed effectively. You can track conversations that representatives completed after escalations and conversations that timed out after 24 hours of inactivity. You can also view the conversation history to follow up and troubleshoot any unresolved issues.
5. To filter the list of conversations by the user who initiated the conversation, select the relevant user from the Initiated By dropdown list. The user can be a customer or an internal user.
6. To see information related to the service appointment, service territory, account, or contact linked to each conversation, click the relevant record link. To see the conversation itself, click the relevant conversation link.
    
    ![Agentforce Scheduling Supervisor View Conversation Info](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_agentforce_supervisor_view_conversation_info.png)

#### See Also

- [Route Work with Omni-Channel](https://help.salesforce.com/s/articleView?id=service.omnichannel_intro.htm&language=en_US)
- [Set Up Queues](https://help.salesforce.com/s/articleView?id=service.queues_overview.htm&language=en_US)