---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 767a91e52b5f27ebd60132f3623a196e40bb8ca2fa445f3c9e7be107305f4c88
title: Clone a Bot
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/bots_service_clone.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.bots_service_clone.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 10532326720d7a1d8cc639b4367502cae79cc52a2755433e89852f826061eee7
description: Admins can clone a bot quickly to help with development, or they can create a similar bot for a different use case.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Clone a Bot

Admins can clone a bot quickly to help with development, or they can create a similar bot for a different use case.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32363e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32363e57 ">To build and manage Einstein Bots:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32363e57 ">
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

Note Cloned bots inherit settings from the Bot Overview page. They also inherit intent and utterance data from the original bot. After cloning, admins can add channels and build intent models.

1. Navigate to the Bot Setup Page and find the bot in the My Bots list.
2. Click the dropdown ![Click the dropdown to clone a bot.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/bots/bots_service_actionmenu.png) and select **Clone**.
3. Enter a new Bot Display Name and API name. The bot requires a unique Bot Display Name and API Name for the cloned bot.
4. After you save your work, the Bot Builder opens to the new bot.