---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cfe1fe2efc187980f6499a4fce88145f45417e2a50c396b69dc51c9078e1fb93
title: Get Started with Einstein Bots
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/bots_service_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.bots_service_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2da13e989930ab839c511f7e82cf48dda926a6b0f227dc1cec071b4f48b3cc01
description: On the Einstein Bots setup page, turn on bots, create an Einstein bot, and access your list of bots.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Get Started with Einstein Bots

On the Einstein Bots setup page, turn on bots, create an Einstein bot, and access your list of bots.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d88169e57">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88169e57 ">To view the Einstein Bot Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88169e57 ">
              <p>View Setup</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Lightning User Experience</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88169e57 ">To build and manage Einstein Bots:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88169e57 ">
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

Before setting up bots, make sure you meet the [Einstein Bots Requirements](https://help.salesforce.com/s/articleView?id=service.bots_service_requirements.htm&type=5&language=en_US).

1. From Setup, in the Quick Find box, enter Einstein Bots, and then select **Einstein Bots**.
    
    ![Click the toggle to start with Einstein Bots.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/bots/bots_service_toggle.png)
2. To get started with Einstein Bots, click the toggle, and accept the terms.
3. Click **New** and then follow the guided setup. To start with a basic framework, select **Start from Scratch**. To create a bot with built-in dialogs that handle many common use cases, select **Intro Template**. Learn more about the options in [Create an Einstein Bot](https://help.salesforce.com/s/articleView?id=service.bots_service_create.htm&release=264.0.0&type=5 "You can create an Einstein Bot from a template or from scratch.").
4. After you complete the guided setup, you can edit specific settings about your bot on the Bot Overview Page. Learn more about each setting in [Update the Bot Overview Page](https://help.salesforce.com/s/articleView?id=service.bots_service_new_bot.htm&release=264.0.0&type=5 "The Bot Overview Page defines important bot settings such as channels, profiles, and logging conversations. Get acquainted with the page to customize your bot.").
    
    ![Select a bot to get started.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/bots/bots_service_select_bot.png)

- **[Enable Einstein Bots in a Scratch Org](https://help.salesforce.com/s/articleView?id=service.bots_service_create_scratch_org.htm&release=264.0.0&type=5)**  
    You can quickly enable Einstein Bots in a scratch org using Salesforce DX.