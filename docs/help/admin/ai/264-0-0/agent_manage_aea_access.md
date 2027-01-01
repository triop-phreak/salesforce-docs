---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a8aa08b92fabc94d6a3897434da823fad688e9ddf59978efbfc608c55416dd8
title: Manage Employee Agent Access
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_manage_aea_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_manage_aea_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 50515adfe1a8641f8e5bc61693e17cbcedc1122a7f340532699bac16b64acdd4
description: Control user access to specific Agentforce Employee agents with permission sets or profiles. In Agentforce Builder, use the Agent Access page. In the legacy Agentforce Builder, use the Agent Access tab.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Manage Employee Agent Access

Control user access to specific Agentforce Employee agents with permission sets or profiles. In Agentforce Builder, use the Agent Access page. In the legacy Agentforce Builder, use the Agent Access tab.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d104150e80">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d104150e83">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d104150e80 ">To build and manage Employee agents:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d104150e83 ">
              <p>Manage AI Agents</p>
              <p dir="ltr">OR</p>
              <p style="margin-bottom:0;" dir="ltr">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

## Manage Employee Agent Access in Agentforce Builder

To give users access to an Agentforce Employee agent created in Agentforce Builder, add permission sets or profiles on the agent's Agent Access page.

1. Open your Agentforce Employee agent in Agentforce Builder.
2. On the Explorer panel, under **Settings**, click **Agent Access**.
3. Add or remove the permission sets and profiles that give users access to the agent.

You can also give users access from Setup. In the Quick Find box, enter Permission Sets or Profiles, select a permission set or profile, edit the Enabled Agent Access settings, select the Agentforce Employee agents to give users access to, and then click **Save**.

Only Agentforce Employee agents appear in the Enabled Agent Access list. If an active agent isn't available to select, confirm that it's an Agentforce Employee agent.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_important.png)

Important If your Agentforce Employee agent is connected to an Experience Cloud site, it runs in the context of the logged-in site user, and access is governed by that user's permission sets and profile. Experience Cloud sites often share a single profile across many external users with the same license. To restrict agent access to specific users instead of everyone on a shared profile, use a permission set: enable the agent on the permission set, then [assign that permission set only to the individual users](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US) you want to have access. For more information about visibility on Experience Cloud sites, see [Who Can See What in Experience Cloud Sites](https://help.salesforce.com/s/articleView?id=platform.networks_visibility.htm&type=5&language=en_US).

## Manage Employee Agent Access in the Legacy Agentforce Builder

To give users access to an Agentforce Employee agent in the legacy builder, you can add permission sets or profiles on the Agent Access tab or add agents to a permission set or profile.

1. From Setup, in the Quick Find box, enter Agent, and then select **Agentforce Agents**.
2. On the Agentforce Agents Setup page, click the name of your agent to open its Details page.
3. Select the **Agent Access** tab.
    
    The Agent Access tab shows a maximum of 2000 permission sets or profiles. If your environment has more than 2000, not all records are visible or searchable in the list.
4. On the **Permission Sets with Agent Access** or **Profiles with Agent Access** tab, click **Add**.
5. Select permission sets or profiles and then click **Add**.

To remove access to an Agentforce Employee agent, select permission sets or profiles on the Agent Access tab and then click **Remove**.