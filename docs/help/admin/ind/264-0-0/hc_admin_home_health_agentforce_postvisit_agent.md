---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 07c99ca2f30392cb40a2415ee59a02aed4a23d3f6acf4ebc5a48f3d0c6929831
title: Create an Agent for Home Healthcare Post-Visit Summary
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_agentforce_postvisit_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce_postvisit_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d7bd75be35b815cebb10c6bddc090dc03d4bd8dfc2ddf73ce3e9f978ddb2f09
description: Create an agent based on the Agentforce Employee Agent template to quickly automate post-visit home healthcare summaries. Complete the setup by integrating the subagent, adding recommended actions, and providing access to care resources. Reduce manual paperwork and accelerate the documentation process by empowering your care team to focus their valuable time on patient care rather than administrative tasks.
products:
  - Health
release: "264"
---
# Create an Agent for Home Healthcare Post-Visit Summary

Create an agent based on the Agentforce Employee Agent template to quickly automate post-visit home healthcare summaries. Complete the setup by integrating the subagent, adding recommended actions, and providing access to care resources. Reduce manual paperwork and accelerate the documentation process by empowering your care team to focus their valuable time on patient care rather than administrative tasks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud, Home Health, and Agentforce for Health Cloud add-on licenses. Requires each user to have the Agentforce for Health Cloud add-on to access the agent action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d197345e64">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d197345e64 ">To create an agent</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d197345e64 ">
              <p>Manage AI Agents </p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d197345e64 ">To add subagent to agent: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d197345e64 ">
              <p>Manage AI Agents AND Manage Agentforce Default Agent</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize
                Application</p>
            </td>

          </tr>
        </tbody>
      </table>

The Home Healthcare Visit Summary subagent includes the Generate Home Healthcare Post-Visit Summary agent action. This agent action calls the Generate Home Healthcare Post-Visit Summary prompt template that's based on the Home Healthcare Post-Visit Summary prompt template type. This default integration enables your agent to use the work order, patient information, agent conversation, and any additional instructions to create a comprehensive post-visit summary. If you want to customize the summary output as per your business needs, make the required changes to the Generate Home Healthcare Post-Visit Summary prompt template and then save and activate it.

1. [Create an agent](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_setup.htm&type=5&language=en_US) based on the Agentforce Employee Agent template.
2. In Agentforce Builder, [add this subagent](https://help.salesforce.com/s/articleView?id=ai.agent_topics_add_asset.htm&type=5&language=en_US) from the asset library to the agent.
    - Home Healthcare Visit Summary
3. [Add recommended actions](https://help.salesforce.com/s/articleView?id=ai.customize_welcome_reco_for_aea.htm&language=en_US&type=5) to the agent, if any. For example, Generate a post-visit summary.
4. [Save, commit, and activate the agent](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_activate_deactivate.htm&language=en_US&type=5).
5. Save your changes.

- **[Subagent: Home Healthcare Visit Summary](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce_topic_post_visit_summary.htm&release=264.0.0&type=5)**  
    The Home Healthcare Visit Summary subagent helps care resources find and review work orders and related records, draft visit documentation, and generate visit summaries during patient home visits. This subagent uses Salesforce records and approved actions to generate responses.