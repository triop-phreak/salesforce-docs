---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 10d7a01f88e662588f53672627356bfa3ab734ea7f5c600ecda5e117a86397b7
title: Connect an Agent to Lightning Experience and Mobile
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_deploy_emp_lex.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_deploy_emp_lex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4ab6afe430b385f604e1128d7a79360e550b4fa962713f9d2b6d194a54663ea4
description: Deploying Agentforce Employee agents to Lightning Experience and the Salesforce mobile app is as easy as activating your agent.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Connect an Agent to Lightning Experience and Mobile

Deploying Agentforce Employee agents to Lightning Experience and the Salesforce mobile app is as easy as activating your agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and
              <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required
                add-on licenses vary by agent type.</a>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/resources-global/_corporate/images/checkmark.png" alt="Check mark"></span>This article applies to: Agentforce Employee agents
              </p>
              <p><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/resources-global/_corporate/images/crossmark.png" alt="Cross mark"></span>This article doesn't apply to: Agentforce Service agents</p>
              <p style="margin-bottom:0;">To learn about channel support for other agent types, see the documentation for
                that type.</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d111363e104">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d111363e104 ">To connect an Employee agent to Lightning Experience and mobile:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d111363e104 ">
              <p>Manage AI Agents</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

Before connecting your agent to Lightning Experience or the Salesforce mobile app, [give your users access to your agent](https://help.salesforce.com/s/articleView?id=ai.agent_manage_aea_access.htm&release=264.0.0&type=5 "Control user access to specific Agentforce Employee agents with permission sets or profiles. In Agentforce Builder, use the Agent Access page. In the legacy Agentforce Builder, use the Agent Access tab."). You can adjust user access while your agent is active.

When you [activate an agent](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_activate_deactivate.htm&release=264.0.0&type=5 "Activate your agent to make it available to your customers or employees. When an agent is deployed to one or more channels, including the Agentforce panel, activating the agent makes it immediately available to your users."), it's available in the Agentforce panel in Lightning Experience and in the Salesforce mobile app for users who have access to it.

If a user has access to multiple agents, they can select which agent to interact with from the Agent Picker dropdown. Agents are sorted by creation date, with the oldest agent appearing first. Only the active version of each agent is displayed. Give each agent a clear, descriptive name so users can easily identify the appropriate agent for their task.