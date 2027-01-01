---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 034ce70fe9b49350bff40c28c9555ed775471c6e893abccf86af6f1a3646e9ed
title: Route Inbound Voice Calls Directly to an Agentforce Service Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/afcc_sv_route_inbound_voice_calls_directly_to_an_agentforce_service_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.afcc_sv_route_inbound_voice_calls_directly_to_an_agentforce_service_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 974e0ed76676a9ba2e1a118c080352f2d1caf7cec7218923c79d5a7dda304fb6
description: Route customer voice calls directly to an Agentforce Service Agent. Reduce caller connection delay and automatically redirect calls to a reps queue if the bot connection fails. Accelerate issue resolution and maximize operational efficiency by delivering a seamless, high-availability AI experience.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Route Inbound Voice Calls Directly to an Agentforce Service Agent

Route customer voice calls directly to an Agentforce Service Agent. Reduce caller connection delay and automatically redirect calls to a reps queue if the bot connection fails. Accelerate issue resolution and maximize operational efficiency by delivering a seamless, high-availability AI experience.

### Required Editions

This article applies to:

Salesforce Voice (Native Telephony)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d105201e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d105201e63 ">To route customer calls:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d105201e63 ">Agentforce Contact Center Admin (Salesforce Voice) Permission Set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d105201e63 ">To create and manage Agentforce Service agents:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d105201e63 ">Manage Agentforce Service Agents Permission Set</td>

          </tr>
        </tbody>
      </table>

Before routing inbound voice calls to an Agentforce Service Agent:

- Procure a telephony phone number from the Communication channels page.

## Configure the Fallback Queue

1. From Setup, enter Queues in the Quick Find box, then select **Queues**.
2. Click **New** or click **Edit** next to an existing queue.
3. Enter a label and queue name.
4. In the configuration with the Omni-Channel Routing section, select an active routing configuration.
5. In the **Supported Objects** section, select **Voice Call** in the Available Objects list and click **Add** to move it to Selected Objects.
6. In the Queue Members section, assign the users, roles, or public groups who handle fallback calls.
7. Click **Save**.

## Route Calls Directly to an Agentforce Service Agent

1. From Setup, enter Communication channels in the Quick Find box, then select **Communication channels**.
2. Click **New channel**, then click **Start**.
3. Under Native channels, select **Voice** and click **next**.
4. On the add a procured number and specify the routing page, configure these settings:
    
    - Phone number: Select your procured telephony phone number from the list.
    - Call Routing: Select Agentforce Service Agent.
    - Agentforce Service Agent: Select the target active agent from the drop-down list. You can filter the list by entering a substring.
    - Fallback Queue: Select or search for the fallback queue to receive calls if the bot encounters a connection failure.
5. Click **next**.
6. Confirm call recording and transcription settings, click **next**, then click **Done**.

## Configure Direct Routing on an Existing Voice Channel

1. From Setup, enter Communication channels in the Quick Find box, then select **Communication channels**.
2. On the All channels tab, select the target voice channel record to open the channel Details page.
3. In the Omni-Channel Routing section, click **Edit**.
4. In the Routing type, select **Agentforce Service Agent**.
5. Configure the routing parameters:
    
    - Agentforce Service Agent: Select or search for the active agent to handle calls on this channel.
    - Fallback Queue: Select or search for the queue to route calls if agent connectivity fails.
6. Click Save and Activate.