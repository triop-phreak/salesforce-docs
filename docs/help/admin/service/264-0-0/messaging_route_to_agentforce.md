---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f79da5da6245b81420774f5a28285dd4d8574cae024fea46087da23dd29fdb48
title: Route Messages Directly to an Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/messaging_route_to_agentforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.messaging_route_to_agentforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 20d76415b01479eb3c558545de76f75c345332b092d3a86e89094d3776411287
description: Save time by routing messages directly to an Agentforce Service agent or Agentforce Employee agent.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Route Messages Directly to an Agent

Save time by routing messages directly to an Agentforce Service agent or Agentforce Employee agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions.</a></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a name="messaging_route_to_agentforce__d747e728"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="messaging_route_to_agentforce__d747e728" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
              <strong>This article applies to:</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced In-App Chat, Enhanced Web Chat v1, Enhanced Web Chat v2, Enhanced
              WhatsApp, Enhanced Facebook Messenger, Enhanced SMS, Enhanced Apple Messages for
              Business, Enhanced LINE, and Bring Your Own Channel</td>

          </tr>
        </tbody>
      </table>

Before you begin, create and activate a [Service agent](https://help.salesforce.com/s/articleView?id=ai.service_agent_setup.htm&language=en_US) or [Employee agent](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_setup.htm&language=en_US).

1. In Setup, enter Messaging Settings in the Quick Find box and then select **Messaging Settings**.
2. Click your channel's name.
3. In the Omni-Channel Routing section, in the Routing Type field, select **Agentforce Service Agent** or **Agentforce Employee Agent**. Then select the agent that you created. If your agent doesn’t appear, activate the agent and refresh the page.
4. Optionally, give your channel a fallback queue. [Create a fallback queue](https://help.salesforce.com/s/articleView?id=service.setting_up_queues.htm&language=en_US). Then, on the Messaging Settings Setup page, select **Enable Fallback Queue** and select the queue that you created. When Salesforce can't route conversations to your agent, it sends the conversation to this queue.