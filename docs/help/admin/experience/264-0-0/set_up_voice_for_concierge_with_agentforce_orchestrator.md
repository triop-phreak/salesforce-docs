---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a85e9449da0f0101173f1873bac8a91c810ce6f810c9fd8b2c1ba9e0e38918e2
title: Set Up Voice for Concierge with Agentforce Orchestrator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/set_up_voice_for_concierge_with_agentforce_orchestrator.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.set_up_voice_for_concierge_with_agentforce_orchestrator.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 75c0ed15f876484d6b7bd8b1967fe27e436504cabf027810c9226daee91816fc
description: To let your customers speak with Concierge on a multi-agent orchestrator, select a primary agent for voice and turn on voice mode on the channel.
products:
  - Experiences
release: "264"
---
# Set Up Voice for Concierge with Agentforce Orchestrator

To let your customers speak with Concierge on a multi-agent orchestrator, select a primary agent for voice and turn on voice mode on the channel.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">This feature is available in Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Foundations and the Agentforce for Service add-on and the Agentforce Voice add-on, or <strong>Agentforce 1 Editions</strong>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Verify Agentforce 1 Edition feature availability with your account executive.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19587e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19587e81 ">Turn on Agentforce Orchestrator and select the primary agent for voice</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19587e81 ">
              <ul>
                <li>Customize Application</li>

              </ul>
              <ul>
                <li>Create and Set Up Experiences</li>

              </ul>
              <ul>
                <li>Manage Agentforce Agents</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19587e81 ">Turn on voice mode on the messaging channel</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19587e81 ">
              <ul>
                <li>Customize Application</li>

              </ul>
              <ul>
                <li>Manage Agentforce Agents</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, confirm all of these.

- Agentforce Orchestrator is configured as the routing target for the messaging channel that Concierge is deployed on.
- The agent that you plan to make the primary agent for voice already exists in your org.
- The primary agent is configured with every topic and tool that your voice callers rely on, across the subject areas that other specialist agents cover in text mode. In voice mode, only the primary agent answers, so topics or tools that live only on a different specialist aren't reachable.
- Voice recording settings on the messaging channel are reviewed. Voice conversations routed through Agentforce Orchestrator aren't recorded, even when voice recording is turned on in the channel. If your org requires recorded audio, don't turn voice on for this orchestrator.

Voice on a multi-agent orchestrator is handled by one primary agent. Select that agent, then turn voice mode on at the messaging channel, and the microphone appears in Concierge Chat for your customers.

1. From Setup, in the Quick Find box, enter Agentforce Orchestrator, and then select **Agentforce Orchestrator**.
2. Open the orchestrator that routes your Concierge messaging channel.
3. In the voice settings for the orchestrator, select an agent as the **Primary Agent for Voice**. Choose the agent that already has every topic and tool your voice callers rely on. Only one agent can hold this role for an orchestrator.
4. Save the orchestrator.
5. From Setup, open the messaging channel that routes to this orchestrator.
6. Turn on voice mode for the channel, and then save.
    
    ![Messaging Settings page showing the Agentforce Voice toggle turned on.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/messaging_setting.png)
7. Open Concierge Chat on this channel and confirm that a microphone appears next to the message field. Tap the microphone and complete a short voice turn to confirm that the primary agent responds in voice.

After you turn voice on, review the primary agent for voice every time you add a new specialist agent to the orchestrator. If you add a specialist agent that owns a subject area voice callers ask about, add the matching topics and tools to the primary agent, so that voice callers still get an answer. Also review the un-metered billing treatment for your Concierge voice traffic. For guest users, the un-metered treatment applies only when your org has the AgentforceSelfServiceResolution org permission turned on. Confirm the billing treatment with your Salesforce account executive before turning voice on for guest traffic.