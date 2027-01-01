---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b2839c833d04d88b8caf8bb37a12d9f2d2ddd57439e530734329e587b9a972d
title: Create an Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_agentforce_create_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_agentforce_create_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd96130e60120fc259add815f0f9354c38f75ab2f1d5d1f4555bd564cec1075b
description: Create the foundational Agentforce Service Agent that serves as your customer-facing representative.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Create an Agent

Create the foundational Agentforce Service Agent that serves as your customer-facing representative.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d29415e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29415e38 ">
              <p>To build and manage Service Agents:</p>
              <p style="margin-bottom:0;">To create a custom
                topic:</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29415e38 ">
              <p>Manage Agentforce Service Agents AND Manage AI Agents</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Create an Agentforce Service Agent.
    
    See [Create an Agent from an Agentforce Service Agent Template](https://help.salesforce.com/s/articleView?id=ai.service_agent_setup.htm&language=en_US).
    
    For this example, use these values to configure the Northern Trail Outfitters agent. Customize these values based on your use case.
    
     
    | Field | Value |
    | --- | --- |
    | Label | Northern Trail Outfitters Agent |
    | API Name | `Northern_Trail_Outfitters_Agent` |
    | Description | This is the Northern Trail Outfitters Agent that helps customers discover and purchase outdoor gear, providing expert recommendations for hiking, trail running, and outdoor adventures. |
    | Role | The agent's job is to assist customers in discovering the right outdoor gear for their adventures, providing personalized product recommendations, answering questions about equipment specifications, and guiding customers through their outdoor gear selection process. |
    | Company | Northern Trail Outfitters is a premier outdoor equipment and apparel retailer specializing in hiking gear, trail running equipment, outdoor clothing, and adventure accessories for outdoor enthusiasts. |
    | Agent User | New Agent User |
    | Keep a record of conversations with enhanced event logs to review agent behavior | Select |
2. Assign the agent's permission set to users.
    1. From Setup, in the Quick Find box, enter Permission Sets, and then click **Permission Sets**.
    2. Select the agent’s permission set (for example, here `Northern Trail Outfitters Agent Permissions`). The permission set is created automatically.
    3. Click **Manage Assignments** and then **Add Assignments**.
    4. Select the checkboxes next to `EinsteinServiceAgent User`, and click **Next**.
    5. Click **Assign**.
3. Create a custom topic to add to your agent, and add it to your agent.
    
    To create custom topics or to add topics, see [Create a Custom Topic in the Legacy Builder](https://help.salesforce.com/s/articleView?id=ai.copilot_topics_add_custom.htm&language=en_US) or [Add a Topic to Your Agent in the Legacy Builder](https://help.salesforce.com/s/articleView?id=ai.copilot_topics_add.htm&language=en_US).
    
    This example shows an Agent Topic configuration for the Northern Trail Outfitters website.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:66.66666666666666%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29415e277">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29415e280">Value</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29415e277 ">Name</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29415e280 ">Outdoor Gear Recommendations</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29415e277 ">Classification Description</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29415e280 ">When a user asks to see, view, or display outdoor gear, products, or
                  equipment use this topic. You must also use this topic when a customer writes
                  they want to know more about a category or specific gear types like "Tell me
                  more about hiking boots", or "I want to discover trail running shoes", or "Show
                  me waterproof jackets".</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29415e277 ">Scope</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29415e280 ">Display the output from the <code>NTO_OutdoorGearFinder</code> action.
                  If you are not able to answer a question, gently explain that you are not able
                  to answer. Never try to transfer to an agent. If a customer's intent is to
                  purchase gear, check availability, or need detailed sizing assistance, use the
                  Topic "Product Support".</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29415e277 ">Instructions</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29415e280 ">
                  <p>Display the exact JSON received as an output from
                    <code>NTO_OutdoorGearFinder</code> action and it must start with
                    ```JSON.
                  </p>
                  <p>Before launching any output action, analyze the customer utterance. Take into
                    account Northern Trail Outfitters has 2 main gender categories: Men, Women.
                    However, gender is just one dimension of our product organization.</p>
                  <p>Under our product structure, Northern Trail Outfitters has these main
                    categories.</p>
                  <p>Product Types:</p>
                  <p>Shoes,</p>
                  <p>Jackets,</p>
                  <p>Tops,</p>
                  <p>Bottoms,</p>
                  <p>Accessories</p>
                  <p>Activity Categories:</p>
                  <p>Hiking,</p>
                  <p>Trail Running,</p>
                  <p>Boots,</p>
                  <p>Rainwear,</p>
                  <p>Hoodies &amp; Sweatshirts,</p>
                  <p>Sandals,</p>
                  <p style="margin-bottom:0;">Radical Series</p>
                </td>

              </tr>
            </tbody>
          </table>

#### See Also

- [_Salesforce Help:_ Get to Know Agentforce Service Agent](https://help.salesforce.com/s/articleView?id=service.bots_service_asa_about.htm&language=en_US)
- [_Salesforce Help:_ Topics in the Legacy Builder](https://help.salesforce.com/s/articleView?id=ai.copilot_topics.htm&language=en_US)