---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fce43c0d4cfad0496cb8ab5498a87fd128b6fb9bb606541f711be500bf3f262b
title: Add a Bot Response Delay
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/bots_service_add_response_delay.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.bots_service_add_response_delay.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 96391798aa398fe02f0228c0cc7565c1e2164fe1fb8d89aed31c95596a132a93
description: Add a delay to bot responses on standard and enhanced channels to deliver multiple messages to the customer at a natural pace. Maximize your customers’ time with a shorter delay, or give your customers more time to read with a longer delay. The bot shows a typing indicator to your customer during delays.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Add a Bot Response Delay

Add a delay to bot responses on standard and enhanced channels to deliver multiple messages to the customer at a natural pace. Maximize your customers’ time with a shorter delay, or give your customers more time to read with a longer delay. The bot shows a typing indicator to your customer during delays.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d51288e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51288e57 ">To build and manage Einstein Bots:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51288e57 ">
              <p>Customize Application</p>
              <p>OR</p>
              <p>Modify Metadata</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Manage Bots</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)

Note Starting August 17, 2026, Einstein Bots is in Maintenance Mode. Existing Einstein Bots continue to be supported and can be used after August 17, 2026. However, no new features or enhancements will be added, and we recommend using Agentforce for new AI agent implementations. See [Upgrade Bots to Service Agent](https://help.salesforce.com/s/articleView?id=service.bots_service_asa_create.htm&type=5&language=en_US) and [Learn about Agentforce](https://trailhead.salesforce.com/content/learn/trails/design-and-implement-ai-agents-with-agentforce).

1. In the Bot Builder menu, click **Overview**.
    
    ![Overview option in Bot Builder menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/bots/bots_service_builder_menu_overview.png)
2. To edit the delay time before a bot messages, select the pencil icon for Bot Response Delay in the Settings area. The default delay is 1.2 seconds. To save your changes, click the checkmark.
    
    ![Bot response delay checkbox and slider](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/bots/bots_service_response_delay.png)