---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ddc07d239f514272e546d4a619a10ffae322e4074f9a9d7f9cd011338252ffe
title: Connect the Agent to Your Messaging Channel in the New Agentforce Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_agentforce_autonomous_scheduling_customer_initiated_setup_messaging_channel_studio.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_agentforce_autonomous_scheduling_customer_initiated_setup_messaging_channel_studio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0853179f139751e38b3109bfbb2eb211e5359988673fa0197f7c5515147e343
description: Now that you’ve created your agent, you’re ready to connect it to your messaging channel.
products:
  - Field Service
release: "264"
---
# Connect the Agent to Your Messaging Channel in the New Agentforce Builder

Now that you’ve created your agent, you’re ready to connect it to your messaging channel.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Field Service and Foundations. Also available with <strong>Einstein 1 Field Service</strong> Edition or <strong>Agentforce 1 Field Service</strong> Edition.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note This task isn’t completed in the Salesforce Go setup and must be done manually.

1. In Setup, find and select **Messaging Settings**.
2. Open the required messaging channel.
3. In Omni-Channel Routing, click **Edit**.
4. For Routing Type, select **Agentforce Service Agent**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note If you already have a flow for routing purposes that you prefer to use, you can select **Omni-Flow** and select that flow here.
5. For Agentforce Service Agent, select the agent that you created.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note Only active agents appear in this list. If you can’t see your agent, go back to Agentforce Builder and activate your agent.
6. Select a Fallback Queue.
7. Save your changes.