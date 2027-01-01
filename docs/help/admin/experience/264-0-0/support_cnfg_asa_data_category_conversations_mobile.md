---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 537684d7d7aa0392acc0b142bfb4b66bc3f8608e20804057cc1e1d6a81d2777a
title: Let Agentforce Service Agent Start Data Category-Based Conversations (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/support_cnfg_asa_data_category_conversations_mobile.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.support_cnfg_asa_data_category_conversations_mobile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e667f8b748a8226c7b5b084c2f8bd238db3f5377e9c94000b5a50ae1d7d8d20d
description: Help your users find what they're looking for faster by setting up Agentforce Service Agent to read the data categories users select in real time and start conversations based on the information.
products:
  - Experiences
release: "264"
---
# Let Agentforce Service Agent Start Data Category-Based Conversations (Beta)

Help your users find what they're looking for faster by setting up Agentforce Service Agent to read the data categories users select in real time and start conversations based on the information.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d67459e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d67459e60 ">To enable agents in Salesforce:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d67459e60 ">
              <p dir="ltr">Manage AI Agents</p>
              <p dir="ltr">OR</p>
              <p style="margin-bottom:0;" dir="ltr">Customize Application</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d67459e60 ">To build and manage Service Agents:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d67459e60 ">
              <p dir="ltr">Manage Agentforce Service Agents AND Manage AI Agents</p>
              <p dir="ltr">OR</p>
              <p style="margin-bottom:0;" dir="ltr">Customize Application</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d67459e60 ">To access knowledge base:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d67459e60 ">Lightning Knowledge</td>

          </tr>
        </tbody>
      </table>

Complete these prerequisites for desktop site and the Salesforce mobile app:

1. Make sure you have [Enhanced Chat set up](https://help.salesforce.com/s/articleView?id=service.miaw_setup_stages.htm&type=5&language=en_US) on your customer site.
2. [Set up your self service portal.](https://help.salesforce.com/s/articleView?id=service.customize_selfservice.htm&type=5&language=en_US)
3. [Set up a service agent.](https://help.salesforce.com/s/articleView?id=service.service_agent_setup.htm&type=5&language=en_US) When you review the topics that come with a service agent, make sure General FAQ and Escalation topics are added. After creating your service agent:
    1. In Agent Builder, click **Knowledge**.
    2. Enable **Show Sources** and enter your knowledge domain URL. This URL is where the Agentforce Service Agent searches for the knowledge articles to answer user queries.
4. [Connect your service agent to Enhanced Chat](https://help.salesforce.com/s/articleView?id=service.agent_setup_channels.htm&type=5&language=en_US).
5. [Configure Agentforce Service Agent to Initiate Context-Driven Conversations Based on Data Categories Selected by Users on the Desktop Site](https://help.salesforce.com/s/articleView?id=service.support_cnfg_asa_data_category_selection_based_context_driven_conversations_desktop.htm&type=5&language=en_US). Follow these steps to share information about data categories with Agentforce Service Agent.
6. [Configure Agentforce Service Agent to Initiate Context-Driven Conversations on the Salesforce Mobile App](https://help.salesforce.com/s/articleView?id=service.support_cfng_ai_exp_on_mobile.htm&type=5&language=en_US) Due to the limited screen space on mobile devices, auto-triggering Agentforce Service Agent when a user enters a search query may be intrusive and distracting to the user. To make your experience better, make a special LWC part for your experience site. This part lets users select if they want Agentforce Service Agent to help them with their questions. This feature is designed to enhance the user experience by providing a more intuitive interaction with Agentforce Service Agent. Customize the name and appearance of the custom component to match your experience site’s theme.

- **[Let Agentforce Service Agent Start Data Category-Based Conversations (Desktop) (Beta)](https://help.salesforce.com/s/articleView?id=experience.support_cnfg_asa_data_category_conversations_desktop.htm&release=264.0.0&type=5)**  
    Follow these steps to share information about data categories selected by users with Agentforce Service Agent.
- **[Configure Agentforce Service Agent to Initiate Context-Driven Conversations on the Salesforce Mobile App](https://help.salesforce.com/s/articleView?id=experience.support_cfng_ai_exp_on_mobile.htm&release=264.0.0&type=5)**  
    Due to the limited screen space on mobile devices, auto-triggering Agentforce Service Agent when a user enters a search query may be intrusive and distracting to the user. For an elevated experience, create a custom LWC component for your experience site that allows users to choose whether they want Agentforce Service Agent to help them with their queries. This feature is designed to enhance user experience by providing a more intuitive interaction with Agentforce Service Agent. Customize the name and appearance of the custom component to match your experience site’s theme.