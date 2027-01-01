---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d932ab8b34ef2c352d22ae93624138856ffa3eabff6d86adbee5cc56ed0ae1a7
title: Monitor Resolution Outcomes Across Help Agents
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/help_agent_view_analytics.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.help_agent_view_analytics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 542b79f1571926518a87e03a9b323a9aca38dc5efaa266bdf7acbaa275d60f82
description: See how your Help Agents are performing across outcomes, see what works and what doesn't for every Help Agent, and whether a change improved those results. Resolution Analytics show billing outcomes and reasons across by channel. Compare results over time to identify resolution trends and escalation spikes. The Resolution Analytics page tracks total billable conversations, agent resolution rates, and escalations without customer feedback.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Monitor Resolution Outcomes Across Help Agents

See how your Help Agents are performing across outcomes, see what works and what doesn't for every Help Agent, and whether a change improved those results. Resolution Analytics show billing outcomes and reasons across by channel. Compare results over time to identify resolution trends and escalation spikes. The Resolution Analytics page tracks total billable conversations, agent resolution rates, and escalations without customer feedback.

### Required Editions

Monitor key performance metrics, resolution rates, and flex credit consumption for your deployed Help Agents to track support effectiveness and customer satisfaction. Resolution Analytics covers resolution events from the point when Help Agent is turned on. Historical records aren't backfilled.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with <strong>Einstein for Service</strong>, <strong>Agentforce for Service</strong>, and <strong>Agentforce 1</strong> editions. It also requires the Help Agent add-on license. These editions come with other required licenses to set up and use Quick Service Agent Configuration, such as the Data 360 license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d34847e79">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34847e82">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34847e79 ">To view Resolution Analytics</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d34847e82 ">
              <ul>
                <li>View Help Agents permission set</li>

                <li>Data Cloud User permission set</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. Before you can view Help Agent Analytics, [Help Agent must be turned on](https://help.salesforce.com/s/articleView?id=service.service_agent_quick_configuration.htm&release=264.0.0&type=5 "In a few quick steps, build AI-powered service channels grounded in your knowledge base by using Quick Service Agent Configuration. Build a Help Agent to resolve customer issues. To provide 24/7 support and deflect cases, deploy the agent to your channels, including Voice, web chat, help portal, SMS, and WhatsApp.").
2. From the app launcher, select and open **Resolution Analytics**.
    
    The Resolution Analytics page shows key [metrics](https://help.salesforce.com/s/articleView?id=service.help_agent_metrics.htm&release=264.0.0&type=5 "Use the billing resolution analytics charts to spot channel-specific escalation spikes, resolution trends, and knowledge gaps. Use this guidance to spot channel-specific escalation spikes, resolution trends, and knowledge gaps. Then take the recommended actions, such as reviewing escalation flows, updating the grounded knowledge, or refining the welcome greeting.") and [charts](https://help.salesforce.com/s/articleView?id=service.help_agent_chart_guidance.htm&release=264.0.0&type=5 "Use the billing resolution analytics charts to spot channel-specific escalation spikes, resolution trends, and knowledge gaps. Use this guidance to spot channel-specific escalation spikes, resolution trends, and knowledge gaps. Then take the recommended actions, such as reviewing escalation flows, updating the grounded knowledge, or refining the welcome greeting.") for all Help Agents.
    
    ![The Resolution Analytics dashboard shows key billing metrics.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/help_agent/help_agent_billing_resolution_analytics.png)
3. To export the billing details to a CSV, in the Overview subtab, click **Export to CSV**.

#### See Also

- [Let Users View Help Agents](https://help.salesforce.com/s/articleView?id=service.help_agent_let_users_view.htm&release=264.0.0&type=5 "To let a user access the Help Agents tab, view agent details, and open related links, assign the View Help Agents permission set. To view resolution analytics, also assign the Data Cloud User permission set.")