---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 291c99e4add3468c83903a9215656a37f41e8c3cbcdeca72a6df272009150c8e
title: Deploy the Agent to Your Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/support_deploy_agent_to_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.support_deploy_agent_to_site.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f09e261bdf4346fb9814e564e161246368f6cfbb436888d51c744d822c4bbcf1
description: First, deploy the agent to your selected Experience Cloud site. This action adds the necessary components to your site page.
products:
  - Experiences
release: "264"
---
# Deploy the Agent to Your Experience Cloud Site

First, deploy the agent to your selected Experience Cloud site. This action adds the necessary components to your site page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, Unlimited, and Developer Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Chat with the Einstein for Service, Einstein Platform, Community, Community Plus, or Agentforce for Service add-on</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;language=en_US&amp;type=5" target="_blank">LWR </a>and <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;language=en_US&amp;type=5" target="_blank">Aura</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17183e83">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17183e83 ">To enable digital experiences:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17183e83 ">Create and Set Up Experiences AND View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17183e83 ">To customize or publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17183e83 ">Create and Set Up Experiences AND View Setup and Configuration AND be a member
              of the site OR View Setup and Configuration AND be a member of the site AND have
              appropriate <a href="https://help.salesforce.com/s/articleView?id=experience.networks_access_control_overview.htm&amp;language=en_US&amp;type=5" target="_blank">role-based site access</a></td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17183e83 ">To set up this Enhanced Chat:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17183e83 ">Customize Application AND Modify Metadata Through Metadata API Function</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17183e83 ">To create and manage Agentforce Service agents: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17183e83 ">Create and Set Up Experiences AND View Setup and Configuration AND be a member
              of the site OR View Setup and Configuration AND be a member of the site AND have
              appropriate <a href="https://help.salesforce.com/s/articleView?id=experience.networks_access_control_overview.htm&amp;language=en_US&amp;type=5" target="_blank">role-based site access </a></td>

          </tr>
        </tbody>
      </table>

Before you begin, make sure you've completed these steps:

- [Create an Agent from an Agentforce Service Agent Template](https://help.salesforce.com/s/articleView?id=ai.service_agent_setup.htm&type=5&language=en_US).
- Create an Experience Cloud site.
- Provision Digital Engagement in your Salesforce org.
- Confirm your org uses Omni-Channel or [Enhanced Chat](https://help.salesforce.com/s/articleView?id=service.miaw_setup_stages.htm&language=en_US) (formerly Messaging for In-App and Web).

1. From Setup, in the Quick Find box, enter Agentforce Agents, and then select **Agentforce Agents**.
2. From the list of agents, select the specific agent you want to deploy (for example, Agentforce Service Agent).
3. In the top right corner of the Agent Details page, click **Open in Builder**.
4. From the Agent Readiness Checklist, select **Deploy Your Agent to an Experience Cloud Site**, and then click **Go to Sites**.
5. Select an Experience Cloud site from the list and click **Deploy**.
    
    ![Deploy Service Agent window](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/deploy_agent_ec.png)
6. When the confirmation window appears, verify the prerequisites are complete, and then click **Yes** to proceed.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)
    
    Note The chat panel doesn’t automatically open in preview mode. Users must manually click the chat icon. In Experience Builder, verify that the Enhanced Chat component is added to the page. If you don’t see it, make sure that Enhanced Chat is configured in Setup. See [Quickly Set Up Enhanced Chat v1 or v2 for Testing](https://help.salesforce.com/s/articleView?id=service.miaw_setup_stages.htm&language=en_US).

#### See Also

- [Enable Salesforce Knowledge in Your Experience Cloud Site](https://help.salesforce.com/s/articleView?id=experience.networks_knowledge_access.htm&release=264.0.0&type=5 "Enable Salesforce Knowledge to quickly get articles to your customers and agents in an Experience Cloud site. Knowledge articles provide accurate information to customers when and where they need it.")