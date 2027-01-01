---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 694585824b2aa00f178d9b901460aed3edec4d4b92dde4089fb289c344f01996
title: Agent Types and Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_setup_explore_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 009b9a1d17c583d4b7d84e26899f25b06734f1ad132fba20f8786e4c082055f9
description: Learn about agent types and default templates for specific clouds and common use cases.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Agent Types and Considerations

Learn about agent types and default templates for specific clouds and common use cases.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25.37313432835821%">
        <col style="width:24.87562189054727%">
        <col style="width:24.87562189054727%">
        <col style="width:24.87562189054727%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d122764e40">Agent Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d122764e43">What it Does</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d122764e46">Required Editions</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d122764e49">Required Permissions</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Agent Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d122764e40 ">Employee Agent</td>

          <td data-label="What it Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d122764e43 ">
            <p>Assists employees by providing access to company knowledge,
              performing tasks, and streamlining workflows across departments.</p>
            <p style="margin-bottom:0;">Before getting started, review <a href="https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_considerations.htm&amp;release=264.0.0&amp;type=5" title="Before setting up an Agentforce Employee agent, keep these considerations in mind.">Considerations for Agentforce Employee Agent</a>.</p>
          </td>

          <td data-label="Required Editions" class="slds-cell-wrap" style="vertical-align:top;" headers="d122764e46 ">
            <p>Available in Enterprise, Performance, Unlimited, and Developer
              Editions with Foundations or Agentforce 1 Editions. Access to some
              standard agent actions requires<a href="https://www.salesforce.com/agentforce/pricing/" target="_blank"> additional add-on licenses</a>.</p>
            <p style="margin-bottom:0;">Agentforce
              Employee agents require <a href="https://help.salesforce.com/s/articleView?id=ai.usage_flex_credits.htm&amp;release=264.0.0&amp;type=5" title="Using Agentforce and embedded AI features can impact credit consumption.">Flex Credits</a>.</p>
          </td>

          <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d122764e49 ">
            <p>To create and manage Agentforce Employee Agent: Manage AI Agents</p>
            <p style="margin-bottom:0;">To use Agentforce Employee Agent, see <a href="https://help.salesforce.com/s/articleView?id=ai.agent_manage_aea_access.htm&amp;release=264.0.0&amp;type=5" title="Control user access to specific Agentforce Employee agents with permission sets or profiles. In Agentforce Builder, use the Agent Access page. In the legacy Agentforce Builder, use the Agent Access tab.">Manage Employee Agent Access</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Agent Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d122764e40 ">Lead Nurturing (formerly known as SDR)</td>

          <td data-label="What it Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d122764e43 ">
            <p>Intelligently engages leads with personalized content, answers common
              questions, and schedules meetings.</p>
            <p style="margin-bottom:0;">Before getting started, review <a href="https://help.salesforce.com/s/articleView?id=sales.sales_agent_sdr_considerations.htm&amp;language=en_US" target="_blank">Considerations for Using
                Agentforce Lead Nurturing</a>.</p>
          </td>

          <td data-label="Required Editions" class="slds-cell-wrap" style="vertical-align:top;" headers="d122764e46 ">Available in Enterprise, Performance, Unlimited, and Developer
            Editions with Foundations or Agentforce 1 Editions</td>

          <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d122764e49 ">See <a href="https://help.salesforce.com/s/articleView?id=sales.sales_agent_sdr_permissions.htm&amp;type=5&amp;language=en_US" target="_blank">SDR Agent Permission
              Sets</a>.</td>

        </tr>
        <tr class="">
          <td data-label="Agent Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d122764e40 ">Sales Coach</td>

          <td data-label="What it Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d122764e43 ">
            <p>Intelligently gives reps personalized, actionable, and stage-specific
              feedback on their sales pitch or role-play session.</p>
            <p style="margin-bottom:0;">Before getting started, review <a href="https://help.salesforce.com/s/articleView?id=sales.sales_coach_agent_gen_ai_considerations.htm&amp;language=en_US" target="_blank">Generative AI Considerations for
                Agentforce Sales Coach</a>.</p>
          </td>

          <td data-label="Required Editions" class="slds-cell-wrap" style="vertical-align:top;" headers="d122764e46 ">Available in Enterprise, Performance, Unlimited, and Developer
            Editions with Foundations or Agentforce 1 Editions</td>

          <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d122764e49 ">See <a href="https://help.salesforce.com/s/articleView?id=sales.sales_agents_coach_permissions.htm&amp;type=5&amp;language=en_US" target="_blank">Agentforce Sales Coach
              Permissions</a>.</td>

        </tr>
        <tr class="">
          <td data-label="Agent Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d122764e40 ">Service Agent</td>

          <td data-label="What it Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d122764e43 ">
            <p>Intelligently supports your customers with common inquiries and
              escalates complex issues.</p>
            <p style="margin-bottom:0;">Before getting started, review <a href="https://help.salesforce.com/s/articleView?id=ai.service_agent_considerations.htm&amp;release=264.0.0&amp;type=5" title="To use Agentforce Service Agent, consider supported functionality, usage, limitations and allowances, limits, and other issues.">Considerations for Agentforce Service Agent</a>.</p>
          </td>

          <td data-label="Required Editions" class="slds-cell-wrap" style="vertical-align:top;" headers="d122764e46 ">Available in Enterprise, Performance, Unlimited, and Developer
            Editions with Foundations or Agentforce 1 Editions. Access to some
            standard agent actions requires <a href="https://www.salesforce.com/agentforce/pricing/" target="_blank">additional add-on licenses</a>.</td>

          <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d122764e49 ">
            <div>
              <p>To create and manage Agentforce Service agents: Manage Agentforce
                Service Agents permission set</p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> This permission set contains the
                    Manage AI Agents permission, which is required to access
                    Agentforce Builder. Manage AI Agents grants org-wide management
                    access to all agents, not just the agent type or template named
                    in the permission set. Users with this permission can manage,
                    activate, and deactivate agents, customize subagents and
                    actions, and monitor agent activity. Assign this permission set
                    only to users who require org-wide agent management
                    access.</div>
                </div>
              </div>
            </div>
            <p style="margin-bottom:0;">To let the agent user securely access data and perform actions, see
              <a href="https://help.salesforce.com/s/articleView?id=ai.agent_user.htm&amp;release=264.0.0&amp;type=5" title="Learn how Agentforce Service agents control data access. Set up an agent user for your Agentforce Service agent and assign permissions, so your agent has everything it needs to do its job.">Configure Service Agent Access</a>.
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Agent Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d122764e40 ">Service Assistant</td>

          <td data-label="What it Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d122764e43 ">
            <p>Intelligently helps your service reps resolve cases faster with case
              summaries and step-by-step resolution guidance.</p>
            <p style="margin-bottom:0;">Before getting started, review <a href="https://help.salesforce.com/s/articleView?id=service.sp_considerations_general.htm&amp;language=en_US" target="_blank">General Considerations for Service
                Assistant</a>.</p>
          </td>

          <td data-label="Required Editions" class="slds-cell-wrap" style="vertical-align:top;" headers="d122764e46 ">Available in Enterprise, Performance, and Unlimited Editions with
            Foundations and the Agentforce for Service add-on or Agentforce 1
            Service Edition</td>

          <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d122764e49 ">See <a href="https://help.salesforce.com/s/articleView?id=service.sp_permissions.htm&amp;type=5&amp;language=en_US" target="_blank">Permissions and Licensing for Service
              Assistant</a>.</td>

        </tr>
        <tr class="">
          <td data-label="Agent Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d122764e40 ">Setup with Agentforce</td>

          <td data-label="What it Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d122764e43 ">
            <p>Helps your Salesforce admins complete Setup tasks, such as managing
              users, troubleshooting issues, and customizing your org. The Setup agent
              is created automatically when you enable Setup with Agentforce and isn’t
              visible or able to be customized in Agentforce Builder.</p>
            <p style="margin-bottom:0;">Before getting
              started, review <a href="https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_considerations.htm&amp;language=en_US" target="_blank">Considerations for Setup with
                Agentforce</a>.</p>
          </td>

          <td data-label="Required Editions" class="slds-cell-wrap" style="vertical-align:top;" headers="d122764e46 ">Available in: Enterprise, Performance, Unlimited, and Developer
            Editions with Foundations or Agentforce 1 Editions</td>

          <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d122764e49 ">To enable or use Setup with Agentforce: <a href="https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_permissions.htm&amp;language=en_US" target="_blank">See Grant Permissions to Use Setup
              with Agentforce</a></td>

        </tr>
        <tr class="">
          <td data-label="Agent Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d122764e40 ">Agentforce (Default) - (Retired) </td>

          <td data-label="What it Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d122764e43 ">
            <p>Helps your employees accomplish key business tasks in Salesforce.</p>
            <p style="margin-bottom:0;">Before getting started, review <a href="https://help.salesforce.com/s/articleView?id=ai.agent_default_considerations.htm&amp;release=264.0.0&amp;type=5" title="To use Agentforce (Default), consider supported functionality, usage, limits and allowances, and more.">Agentforce (Default) Considerations</a>.</p>
          </td>

          <td data-label="Required Editions" class="slds-cell-wrap" style="vertical-align:top;" headers="d122764e46 ">
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-warning"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_important.png" alt="Important"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Important</span> Starting June 17, 2025, Agentforce
                  (Default) will not include new features or improvements and isn’t available in new
                  Salesforce environments. We recommend migrating to Agentforce Employee agent for continued
                  enhancements and support. If you plan to transition to Agentforce Employee agent or make
                  related license changes, complete the migration of your existing Agentforce (Default) agents
                  in advance to avoid potential disruption in agent availability. If you can't complete the
                  migration in advance, you can create new agents after the transition, which can involve some
                  downtime. See <a href="https://help.salesforce.com/s/articleView?id=ai.migrate_agentforce_default_to_aea.htm&amp;type=5&amp;language=en_US" target="_blank">Migrate from Agentforce (Default) to Agentforce Employee
                    Agent</a>.</div>
              </div>
            </div>
          </td>

          <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d122764e49 ">
            <p>To create and manage Agentforce (Default): Manage AI Agents AND
              Manage Agentforce Default Agent OR Customize Application</p>
            <p style="margin-bottom:0;">To use Agentforce (Default), see <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_setup_user_access.htm&amp;release=264.0.0&amp;type=5" title="Give your employees access to the default Agentforce agent by assigning permissions to users.">Give Users Access to Agentforce (Default)</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Agent Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d122764e40 ">Agent for Setup - (Retired)</td>

          <td data-label="What it Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d122764e43 ">
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png" alt="Note"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Agent for Setup is no longer being updated and can’t be enabled in
                  new orgs beginning April 2026. We recommend that you use Setup with
                  Agentforce instead, which can help with many more administrative
                  tasks and is automatically updated with new functionality.</div>
              </div>
            </div>
            <p>Helps your org admins with every day administration tasks, looks for
              answers in Salesforce Help, and more.</p>
            <p style="margin-bottom:0;">Before getting started, review <a href="https://resources.docs.salesforce.com/rel1/doc/en-us/static/pdf/setup_agent_original.pdf" target="_blank">Agent for Setup
                Considerations</a>.</p>
          </td>

          <td data-label="Required Editions" class="slds-cell-wrap" style="vertical-align:top;" headers="d122764e46 ">Available in Enterprise, Performance, Unlimited, and Developer
            Editions with Foundations or Agentforce 1 Editions</td>

          <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d122764e49 ">
            <p>To create and manage Agent for Setup: Customize Application OR
              Agentforce Default Admin permission set AND View Setup and
              Configuration</p>
            <p style="margin-bottom:0;">To use Agent for Setup: Access Agentforce Default Agent permission
              set AND View Setup and Configuration</p>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note Users with the Manage AI Agents permission can manage, activate, and deactivate agents, customize subagents and actions, and monitor agent activity. Assign this permission only to users who require org-wide management access to all agents.

- **[Considerations for Agentforce Service Agent](https://help.salesforce.com/s/articleView?id=ai.service_agent_considerations.htm&release=264.0.0&type=5)**  
    To use Agentforce Service Agent, consider supported functionality, usage, limitations and allowances, limits, and other issues.
- **[Considerations for Agentforce Employee Agent](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_considerations.htm&release=264.0.0&type=5)**  
    Before setting up an Agentforce Employee agent, keep these considerations in mind.
- **[Agentforce (Default) Considerations](https://help.salesforce.com/s/articleView?id=ai.agent_default_considerations.htm&release=264.0.0&type=5)**  
    To use Agentforce (Default), consider supported functionality, usage, limits and allowances, and more.

#### See Also

- [Agentforce Considerations](https://help.salesforce.com/s/articleView?id=ai.copilot_considerations.htm&release=264.0.0&type=5 "Carefully review the support, limits, and considerations for AI agents.")
- [Agent Execution Context and Data Access by Type](https://help.salesforce.com/s/articleView?id=ai.agent_execution_data.htm&release=264.0.0&type=5 "Learn how Agentforce Employee, Lead Nurturing (Sales), and Service agents run actions and how data access is controlled for each agent type.")