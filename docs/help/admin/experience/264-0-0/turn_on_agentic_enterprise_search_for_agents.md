---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a6ff7da6c91e2322ff067db579a3d43c0269f37c9349ea4cabef4a489206a13
title: Turn On Agentic Enterprise Search for Agents
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/turn_on_agentic_enterprise_search_for_agents.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.turn_on_agentic_enterprise_search_for_agents.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb21ecf63087d7229fd09f8946cccc1eefe5b674229d65ffdb0fc1a2c93c12d7
description: Enable the search logic that allows your agent to summarize articles and resolve queries using your customer relationship management (CRM) data. This setup provides the foundation for the Agentforce Service agent to retrieve results from your Enterprise Knowledge data.
products:
  - Experiences
release: "264"
---
# Turn On Agentic Enterprise Search for Agents

Enable the search logic that allows your agent to summarize articles and resolve queries using your customer relationship management (CRM) data. This setup provides the foundation for the Agentforce Service agent to retrieve results from your Enterprise Knowledge data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in Enterprise and Unlimited editions for an additional cost. To purchase, contact your Salesforce account executive.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Aura Experience Cloud sites that use Build Your Own Template</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: LWR Experience Cloud sites that use Build Your Own Template</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d33550e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33550e66 ">To enable Autonomous Enterprise Search</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33550e66 ">
              <ul>
                <li>Customize Application </li>

              </ul>
              <ul>
                <li> Manage Agentforce Agents</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33550e66 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33550e66 ">Manage Agentforce Agents</td>

          </tr>
        </tbody>
      </table>

Before you start make sure you have,

- External Einstein Agent License: You must build your agent by using the Agentforce Service Agent template.

- End-User Permissions: Salesforce admins must assign the API Enabled permission set to Customer Community Plus users. Without this, the search returns empty results.

1. From Setup, enter Agentforce Coworker in the Quick Find box and select **Get Started with Agentforce Coworker**.
2. To activate the feature, set the Agentforce Cowork toggle to On.
3. Scroll to the Advanced Search Options section and select **Go to Search Manager**.
4. In the Search Manager sidebar, locate and select **Knowledge**.
5. On the Search Index Fields tab, identify the fields containing your core article content.
6. Select the Search Result Fields tab and make sure Title and URL Name are selected.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)
    
    Note Selecting these fields allows the agent to provide clickable links and citations. To ensure users can actually see these AI-generated summaries and citation links in the chat window, they must be assigned the Agentforce Coworker User permission set.
7. To review how Agentforce Coworker identifies users across integrated data sources, return to the search set up page and from the Agentforce Coworker setup page, select **Go to User Mapping**.
8. Agentforce Coworker uses identity resolution to match user accounts across data sources, using email addresses or single sign-on IDs. This ensures search results reflect the permissions users have in each system. Review and manually resolve incorrect matches.
9. From Setup, enter Agentforce Orchestrator in the Quick Find box and select **Agentforce Orchestrator**.
10. Click the name of your specific Agentforce Orchestrator record from the list.
11. Locate the Tool Settings section and make sure the Agentforce Service Agent is selected as the primary tool.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note The Orchestrator interacts directly with the ASA, which handles conversational intent and relies on its underlying search configurations to surface knowledge.