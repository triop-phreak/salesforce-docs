---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ba1fdabfa6cfbae07acc16d000cc3ccfe31d16db0ae095f80022175ac5eef8e
title: Default Settings for a Help Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/help_agent_default_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.help_agent_default_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b1c7b7d3ee568d28cb775124d34bea71382fe12dab39b301f91786b03217da55
description: A Help Agent comes with default settings that determine its behavior and how work is escalated.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Default Settings for a Help Agent

A Help Agent comes with default settings that determine its behavior and how work is escalated.

![Agent Definition page in Agentforce Builder showing the Help Agent configuration with subagents, connections, and data library](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/help_agent/help_agent_details.png)

These default settings control how escalation is routed out of the box.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:30%">
        <col style="width:70%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22976e48">Setting</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22976e51">Default</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22976e48 ">Escalation Flow</td>

          <td data-label="Default" class="slds-cell-wrap" style="vertical-align:top;" headers="d22976e51 ">
            <p>When you create a Help Agent, you can select an outbound flow that escalates
              conversations from the Help Agent to a service rep. If you don't select one,
              Salesforce creates a default flow for you. If you create multiple Help Agents,
              Salesforce creates a separate outbound flow for each agent.</p>
            <p>To see the escalation flow assigned to the Help Agent, in Agentforce Builder, see
              the connection settings for the agent.</p>
            <p>The default escalation flows follow these naming conventions:</p>
            <ul>
              <li>For a Messaging channel (web chat or help portal):
                <code>Quick_Agentforce_Service_Agent_&lt;suffix&gt; Outbound Messaging
                    Flow</code>
              </li>

              <li>For a Voice channel: <code>Agent_&lt;suffix&gt;_&lt;phone_number&gt; Outbound
                    Voice Flow</code></li>

            </ul>
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png" alt="Note"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> The <code>agent_bundle_definition_version</code> placeholder is an internal
                  identifier for the agent bundle definition, not the agent version number shown in
                  Agentforce Builder. It appears as an alphanumeric code (for example,
                  00G6P2AU).</div>
              </div>
            </div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22976e48 ">Default Routing Configuration</td>

          <td data-label="Default" class="slds-cell-wrap" style="vertical-align:top;" headers="d22976e51 ">
            <p>When you create a Help Agent, Salesforce creates a default routing
              configuration.</p>
            <p>The default routing configuration comes with these names:</p>
            <ul>
              <li>Help Agent Routing (for web chat and help portal). Both channel types share this
                routing configuration.</li>

              <li>Service Agent Routing (for a Voice channel)</li>

              <li>HA Messaging Routing (for escalations)</li>

            </ul>
            <p style="margin-bottom:0;">Each Voice channel agent has a unique queue and routing configuration. The routing
              configurations have the same “Service Agent Routing” label, but unique developer
              names.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22976e48 ">Default Queue</td>

          <td data-label="Default" class="slds-cell-wrap" style="vertical-align:top;" headers="d22976e51 ">
            <p>When you create a Help Agent, Salesforce creates default queues and assigns them to
              their respective default routing configurations.</p>
            <p>The default queues follow these naming conventions:</p>
            <ul>
              <li>HA Messaging Queue (for escalations)</li>

              <li>Help Agent Queue (for web chat and help portal)</li>

              <li>Service Agent Routing (for a Voice channel)</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22976e48 ">Action When Escalation Fails</td>

          <td data-label="Default" class="slds-cell-wrap" style="vertical-align:top;" headers="d22976e51 ">By default, the Escalation with Feedback subagent invokes the Create Case action
            when escalation fails.</td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Default Subagents and Actions for a Help Agent](https://help.salesforce.com/s/articleView?id=service.help_agent_default_subagents_actions.htm&release=264.0.0&type=5 "The Help Agent template includes preconfigured subagents and actions designed to address common customer requests.")
- [View and Edit a Help Agent](https://help.salesforce.com/s/articleView?id=service.help_agent_edit.htm&release=264.0.0&type=5 "View a Help Agent’s details, and edit the selected version from the Help Agents tab.")
- [Customize Escalations from a Help Agent to a Service Rep](https://help.salesforce.com/s/articleView?id=service.help_agent_default_settings.htm&release=264.0.0&type=5 "While the Help Agent comes with default configurations designed to support common service workflows out of the box, you can tailor these settings to better align with your specific business requirements. To customize out-of-the-box solutions or create your own, use Agentforce Builder and agent assets, including subagents, actions, filters, and variables.")