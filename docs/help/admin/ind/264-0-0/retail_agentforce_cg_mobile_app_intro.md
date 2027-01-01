---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bada4e1ec0f3b3300b12f94fc91b4eeb0420eebf03b280a902ef1355ee2729df
title: Agentforce in Consumer Goods Cloud Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_agentforce_cg_mobile_app_intro.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_agentforce_cg_mobile_app_intro.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 990f7c2e733aa85640c5c85828a5063d62626f02ee3ed4998320e784e19478b9
description: Agents help sales reps gain key customer insights. They provide valuable information on account revenue, order history, top and bottom-performing products, and compliance data derived from audits. You can work with your agents on a sidebar while using the Consumer Goods Cloud mobile app on your tablet during customer visits. Use platform or custom-built agents to quickly identify upsell opportunities and create personalized sales offerings.
products:
  - Consumer Goods
release: "264"
---
# Agentforce in Consumer Goods Cloud Mobile App

Agents help sales reps gain key customer insights. They provide valuable information on account revenue, order history, top and bottom-performing products, and compliance data derived from audits. You can work with your agents on a sidebar while using the Consumer Goods Cloud mobile app on your tablet during customer visits. Use platform or custom-built agents to quickly identify upsell opportunities and create personalized sales offerings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience </p>
            <p style="margin-bottom:0;">Available in: <strong>Agentforce 1</strong>, <strong>Einstein 1</strong>, <strong>Enterprise</strong>, and
              <strong>Unlimited</strong> editions with Consumer Goods
              Cloud Retail Execution and Agentforce for Consumer Goods Cloud add-on
              licenses.
            </p>
          </td>

        </tr>
      </tbody>
    </table>

## Get Started

Before you begin, make sure [Agentforce is enabled in the Consumer Goods Cloud mobile app](https://help.salesforce.com/s/articleView?id=ind.retail_enable_agentforce_cg_mobile_app.htm&release=264.0.0&type=5 "To turn on Agentforce in the Consumer Goods Cloud mobile app, enable a sync setting."). To interact with an agent from a sidebar in the mobile app, enable the [Agentforce Sidebar](https://help.salesforce.com/s/articleView?id=ind.retail_enable_agentforce_sidebar_cg_mobile_app.htm&release=264.0.0&type=5 "To turn on the Agentforce side bar in your Consumer Goods Cloud mobile app, enable a sync setting.") sync setting.

On the Consumer Goods Cloud mobile app, tap the agent icon, and then type in your query. If multiple agents are active, select your preferred agent from the list to interact with. To use voice commands to ask your query, tap the microphone and allow access to the use of microphone.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note A voice request will not trigger a spoken response from the agent.

![Agentforce page on CG mobile app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/consumer_goods_retail_admin/images/retail_agentforce_on_cg_mobile_app.png)

## Limitations for Agentforce on Consumer Goods Cloud Mobile App

- These UI options aren’t functional on the Agentforce page in the mobile app:
    - The More Options menu.
    - The ![Icon to close chat session on Agentforce page on CG mobile app](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/consumer_goods_retail_admin/images/retail_agentforce_cg_mobile_app_close_icon.png) action on the title bar. Tap **Back** to exit the Agentforce page and return to the Consumer Goods Cloud mobile app page.
    - Navigation links or actions in the agent response. For example, View and Edit.
        
        ![View and edit actions on Agentforce page in CG mobile app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/consumer_goods_retail_admin/images/retail_agentforce_agents_cg_mobile_app.png)
- (iOS only) The Agentforce page title appears as AF\_AGENTFORCE. This will be fixed in a future release.
    
    ![Agent header title on CG mobile app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/consumer_goods_retail_admin/images/retail_agentforce_cg_mobile_app_header_title_issue.png)
- (Android only) Profile pictures are not supported in Agentforce chatbox.
- Review these limitations before using Agentforce from a sidebar in the Consumer Goods Cloud mobile app:
    - Android tablets
        - Header UI: The Agentforce sidebar header doesn't scale to fit smaller app layouts. The sidebar container resizes correctly, but the header’s height, font size, and padding remain fixed. As a result, the header appears disproportionately large when the container is small.
        - Theming: Agentforce SDK doesn't support custom theming for the Agentforce panel header. The header defaults to a white background.
        - Page context: You cannot reset the page context, but you can set it to a new value.
    - iOS tablets
        - Context switching: Agentforce doesn't automatically update the page context when navigating between records. To update the context, clear the chat, close the Agentforce panel, and reopen it. This is a known issue on iOS tablets and will be fixed in a future release.
        - Internet connectivity: If the device loses its internet connection, the Agentforce response stays in a loading state. When the device reconnects to the internet, the Send button stays disabled. To resolve the issue, restart the mobile app.
        - Multi-Agent chat history: Chat history is only preserved when you use the default agent. If you switch to a different agent, your context and chat history will be lost the next time you close and reopen the sidebar.

- **[Set Up Context Passing for Agentforce](https://help.salesforce.com/s/articleView?id=ind.retail_agentforce_setup_context_passing.htm&release=264.0.0&type=5)**  
    Help your agents work faster and with greater accuracy by analyzing contextual data in the Consumer Goods Cloud mobile app. You can define how the app builds and sends this context by setting up process and business logic contracts in your customization project.