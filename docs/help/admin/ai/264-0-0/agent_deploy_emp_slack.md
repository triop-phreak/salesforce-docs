---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0963a596ab7709dea6dfbf97fa0032552860e3f5a5ba2656044e9de1310b9ae0
title: Connect an Agent to Slack
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_deploy_emp_slack.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_deploy_emp_slack.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: baf4d865648111bc4f658e98fcaa7e0cb2d7859a1fce47b92fdcac3489dd13c1
description: Collaborate with Agentforce Employee agents in the same place where your team collaborates. Add the Slack connection to your agent and then finish setting up the agent in Slack.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Connect an Agent to Slack

Collaborate with Agentforce Employee agents in the same place where your team collaborates. Add the Slack connection to your agent and then finish setting up the agent in Slack.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d28904e106">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28904e106 ">To connect an Employee agent to Slack:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28904e106 ">
              <p>Manage AI Agents</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. [Connect Salesforce and Slack](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack).
2. In Agentforce Builder, [add the Slack connection to your agent](https://help.salesforce.com/s/articleView?id=ai.agent_connections_set_up.htm&release=264.0.0&type=5 "To get started with deploying your agent to channels, add connections to it. Each connection includes behind-the-scenes instructions that help an agent reason and respond for one or more channels. Each connection contains adaptive response formats that help your agent structure responses and deliver multimedia content, such as images, buttons, links, and videos. You can find adaptive response formats and other settings, including the Omni-Channel flows that route conversations to and from an agent, in your connection settings."). Or, in the legacy builder, [install the Slack external client app](https://slack.com/help/articles/36218109305875-Set-up-and-manage-Agentforce-in-Slack#connect-salesforce-and-slack) and then add Slack as an external app in your agent’s Messaging connection.
3. [Give your users access to your agent](https://help.salesforce.com/s/articleView?id=ai.agent_manage_aea_access.htm&release=264.0.0&type=5 "Control user access to specific Agentforce Employee agents with permission sets or profiles. In Agentforce Builder, use the Agent Access page. In the legacy Agentforce Builder, use the Agent Access tab.") and then [activate it](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_activate_deactivate.htm&release=264.0.0&type=5 "Activate your agent to make it available to your customers or employees. When an agent is deployed to one or more channels, including the Agentforce panel, activating the agent makes it immediately available to your users."). When an agent interacts with a user in Slack, the agent respects the user’s Salesforce licenses, permissions, and other access controls.
4. If you have a Pro or Business+ Slack subscription, install your agent in your Slack Workspace.
    1. On the left-hand sidebar, hover over **Admin** and then select **Manage Agentforce**.
    2. Next to the agent name, click **Review agent**. Review the agent’s permissions and then click **Install agent**.
5. If you have an Enterprise Slack subscription, install your agent in one or more Slack Workspaces.
    1. On the left-hand sidebar, click **Home** and then click your Slack organization name.
    2. Hover over **Tools & Settings** and then select **Organization settings**.
    3. Click on **Salesforce** and then click **Agentforce**.
    4. Next to the agent name, click **Review Agent**. Review the agent’s permissions and then click **Install Agent**.
    5. Select the workspaces that you want to add the agent to and then click **Add to workspaces**.
6. Optionally, edit the agent’s profile.
    1. On the left-hand sidebar, click **Agentforce**.
    2. Select the **Managed by you** tab.
    3. Next to the agent name, click the three dots icon and then select **View Agent Profile**.
    4. Edit the profile fields that you’d like to change and then click **Save**.

#### See Also

- [_Slack Help Center_: Set up and manage Agentforce in Slack](https://slack.com/help/articles/36218109305875-Set-up-and-manage-Agentforce-in-Slack#manage-agentforce-agents)
- [_Trailhead_: Agentforce Configuration for Slack Deployment](https://trailhead.salesforce.com/content/learn/modules/agentforce-configuration-for-slack-deployment)