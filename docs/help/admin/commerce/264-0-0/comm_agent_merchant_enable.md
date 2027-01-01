---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2bc5b67721d49ed72dd0c69bd9197993577d76ce8c37e16ce116e5b545e58584
title: Enable Agentforce Merchandising for B2B Stores
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_agent_merchant_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_agent_merchant_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 541e78fc719080b8f35553c2651ce8598f88de7f825fd4934170952442f5495a
description: Use the Merchandising Agent to complete merchandising tasks with natural-language requests.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Enable Agentforce Merchandising for B2B Stores

Use the Merchandising Agent to complete merchandising tasks with natural-language requests.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

The Merchandising Agent requires a Commerce Growth or Advanced license. Using AI capabilities in production or sandbox environments consumes Einstein Requests. Some AI capabilities also consume Data 360 credits. To learn more, see [Einstein Usage](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage.htm&language=en_US).

Before you begin, complete these prerequisites:

- [Set up Data 360](https://help.salesforce.com/s/articleView?id=commerce.comm_datacloud_commerce_setup_b2b_d2c.htm&language=en_US).
- [Connect Experience Cloud to Data 360](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_data_cloud.htm&language=en_US).
- [Set up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&language=en_US).
- [Set up a Commerce store](https://help.salesforce.com/s/articleView?id=commerce.comm_quick_start.htm&language=en_US).

To turn on the Merchandising Agent:

1. At the top of the page, click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_setup_icon_no_border.png) and select **Setup**.
2. In the Quick Find box, enter and select **Agentforce Agents**.
3. Turn on Agentforce Agents and refresh the page.
    
    After you turn on Agentforce Agents, refresh the page to see the + New Agent button to create agents.
    
    ![Screenshot showing the Agentforce Agents toggle enabled and the New Agent button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_agent_enable.jpg)
4. Click **New Agent**.
5. In the Agentforce Builder, select the **Agentforce Employee Agent** template.
6. For **Agent Name**, enter a name, and then click **Let's Go**.
    
    Salesforce automatically generates the developer name.
7. In the Editor window for the agent you created, click **+** and then select **Add from Asset Library**.
8. Select the subagents for the Merchandising Agent.
    
    See [Merchandising Agent Subagents](https://help.salesforce.com/s/articleView?id=commerce.comm_merchantagent_subagentslist.htm&release=264.0.0&type=5 "The Merchandising Agent uses subagents to perform specific tasks. Add subagents to the Merchandising Agent in Agentforce Builder.")
9. Click **Add to Agent**.
10. Save and commit the version of the Merchandising Agent.
11. Activate the agent.
12. In the Preview window, enter a merchant prompt. Use natural language to test whether the Merchandising Agent understands the request and starts the appropriate actions.
13. Grant users access to the Merchandising Agent by assigning permission sets or profiles. See [Manage Employee Agent Acces](https://help.salesforce.com/s/articleView?id=ai.agent_manage_aea_access.htm&language=en_US).
    
    Create separate permission sets for admins who set up the Merchandising Agent and merchants who use it. Subagents that use Data 360 or prompt templates require additional permissions.
    
    After you assign permissions, users can select the Merchandising Agent from the Agentforce icon ![Agentforce icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_einstein_icon.jpg) in the header.
14. To make the Merchandising Agent available in Lightning Experience or in the Commerce app, [deploy it to channels](https://help.salesforce.com/s/articleView?id=ai.agent_parent_deploy.htm&language=en_US).

#### See Also

- [Merchandising Agent Subagents](https://help.salesforce.com/s/articleView?id=commerce.comm_merchantagent_subagentslist.htm&release=264.0.0&type=5 "The Merchandising Agent uses subagents to perform specific tasks. Add subagents to the Merchandising Agent in Agentforce Builder.")
- [Test Your Agent](https://help.salesforce.com/s/articleView?id=ai.agent_parent_test.htm&language=en_US)