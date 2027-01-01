---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 347c5c120f7c4fb68d10db75239c7a15bcb80a94508cab9e5d7754e4601c264d
title: Route Unified WhatsApp Sessions in Service Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_service_routing.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_service_routing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 12cc054ddca7da9d8fda945a5f908486e07ed51063ddf27e8678fddde3b75198
description: When you set up your Messaging Channel Routing Type for Unified WhatsApp, you chose to route Unified WhatsApp sessions to an Omni-Flow, a queue, or a user. If you selected Omni-Flow, you can route work between service agents, bots, or service reps.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Route Unified WhatsApp Sessions in Service Cloud

When you set up your Messaging Channel Routing Type for Unified WhatsApp, you chose to route Unified WhatsApp sessions to an Omni-Flow, a queue, or a user. If you selected Omni-Flow, you can route work between service agents, bots, or service reps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: </p>
              <ul>
                <li><strong>Enterprise</strong> and <strong>Unlimited</strong> Editions for Service Cloud</li>

                <li><strong>Growth</strong> or <strong>Advanced</strong> Editions Marketing Cloud Next</li>

                <li><strong>Pro+</strong>, <strong>Corporate+</strong>, and <strong>Enterprise+</strong> Editions for Marketing
                  Cloud Engagement</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d13057e92">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13057e92 ">To set up an Omni-Channel Flow</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13057e92 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Here's an example of an Omni-flow that routes to a Service Agent. These instructions assume that you've [enabled Omni-Channel](https://help.salesforce.com/s/articleView?language=en_US&id=service.omnichannel_enable.htm) and [created a Service Agent](https://help.salesforce.com/s/articleView?language=en_US&id=ai.copilot_intro.htm).

## Create a Service Channel for Messaging

Create a service channel for your Messaging channels. The service channel links your routing logic to the Messaging Session object.

1. In Setup, go to the Service Channels page.
2. Click **New**.
3. Enter a name for your service channel, such as All Messaging.
4. Select **Messaging Session** as the Salesforce object.
5. Configure the other options, and save your service channel.

## Create an Omni-Channel Flow

Use Omni-Channel flow to route Unified WhatsApp messaging sessions to service agents, bots, or service reps. In this example, the flow routes a messaging session to a service agent.

1. In the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. Search for and select **Omni-Channel Flow**, and click **Create**.
4. In the layout dropdown, select **Free-Form**.
5. Under Manager, in the left-side panel, click **New Resource**.
    
    ![The new Resource modal, showing all fields.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-unified_messaging-264-0-0-production-enus/b99c6e61-18ca-4a1a-bfc5-4998557cc782/unified_messaging/images/uwa_omni_flow_1.png)
    
    1. Under Resource Type, select **Variable**.
    2. Under API Name, enter recordId.
    3. Under Data Type, select **Text**.
    4. Under Availability Outside the Flow, select **Available for Input**.
    5. Click **Done**.
6. Back on the left-side panel, select the **Elements** tab.
7. Drag and drop the **Route work** element onto the flow canvas.
    
    ![New Route Work element modal with all fields displayed.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-unified_messaging-264-0-0-production-enus/b99c6e61-18ca-4a1a-bfc5-4998557cc782/unified_messaging/images/uwa_omni_flow_2.png)
    
    1. Under How Many Records to Route?, select **Single**.
    2. In Record ID Variable, select **{recordId}**.
    3. Under Service Channel, select the service channel that you created in the previous section.
    4. Under Route To, select **Agent**.
    5. Under Agent, select **Select Agent**.
    6. Under Agent ID, select your service agent.
    7. Under Backup Queue, select **Select Queue**.
    8. Under Queue ID, select a queue.
    9. Click **Done**.
8. Save and activate your flow.