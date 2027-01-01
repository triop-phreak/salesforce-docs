---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 24e944a44ea4610e49eb0372feb987270594938c993506a40461efcd3b9fca2c
title: Route Outbound Voice Calls to Agentforce Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/afcc_sv_route_outbound_voice_calls_to_agentforce_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.afcc_sv_route_outbound_voice_calls_to_agentforce_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 26617f56d48c9e79f83fa29f08c08b8d63c9f60a347a0f76430770909cbb35d3
description: Initiate automated outbound voice calls and connect customers directly to an Agentforce agent using Initiate Outbound Voice call action. You can automate appointment reminders such as insurance renewals, and service updates by connecting outbound callers directly to an Agentforce agent.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Route Outbound Voice Calls to Agentforce Agent

Initiate automated outbound voice calls and connect customers directly to an Agentforce agent using Initiate Outbound Voice call action. You can automate appointment reminders such as insurance renewals, and service updates by connecting outbound callers directly to an Agentforce agent.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d67600e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d67600e63 ">To direct voice calls :</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d67600e63 ">Agentforce Contact Center Admin (Salesforce Voice) Permission Set</td>

          </tr>
        </tbody>
      </table>

Let’s consider a proactive appointment confirmation scenario where an upcoming service appointment requires customer verification. Rather than waiting for manual outreach, the system places an outbound call to connect the customer directly with an Agentforce agent that confirms availability.

1. From Setup, enter Flows in the Quick Find box, then select **Flows**.
2. Click **New Flow** and select **Record-Triggered Flow**.
3. In the Configure Start panel, specify these settings:
    
    - Object: Cases
    - Trigger: A record is created
    - Condition Requirements: None
    - Optimize the Flow for: Actions and Related Record
4. Turn on **Add Asynchronous Path**.
    
    ![Async image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/agentforce_contact_center/afcc_sv_async.png)
5. On the canvas, navigate to the Run Asynchronously path, click ![add](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/agentforce_contact_center/afcc_sv_add_icon.png), and select the Initiate Outbound Voice Call action.
6. In the action panel, configure these parameters:
    
    - Amount of Time: Specify the maximum wait time before the action times out.
    - Include timeout path: Enable the toggle switch to generate a Timed Out path and prevent execution errors if the duration expires.
    - Recipient Phone Number: Select the resource for the customer's phone number or Enter the number..
    - Caller ID: Select the number procured from the Native Contact Center for outbound calls. This list only shows numbers that have been enabled for caller line identification.
    - Routing Type: Select Agentforce Service Agent.
    - Agentforce Service Agent:Select an active bot from the list or search for an agent and select.
    - Fallback Queue: Select the queue to route the call to the queue if agentforce agent connection fails or encounters an error.
7. Save and activate the flow.