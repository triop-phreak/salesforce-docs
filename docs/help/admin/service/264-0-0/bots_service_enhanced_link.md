---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f143196df8c29ad99d0e34d67a16e11b96321f78f2ca13f1c1a6c6d598157f8
title: Display an Enhanced Link in an Enhanced Bot
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/bots_service_enhanced_link.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.bots_service_enhanced_link.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a91894ec5147bdd5d333cde9a2b83c9d075b2f1a6dcffccd51cc0ff047b3352
description: Send a customized, interactive web page link over your enhanced channels with the enhanced link messaging component.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Display an Enhanced Link in an Enhanced Bot

Send a customized, interactive web page link over your enhanced channels with the enhanced link messaging component.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a> for Einstein Bots.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&amp;language=en_US" target="_blank">View supported editions</a> for Messaging.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d45272e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45272e64 ">To build and manage Einstein Bots:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45272e64 ">
              <p>Customize Application</p>
              <p>OR</p>
              <p>Modify Metadata</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Manage Bots</p>
            </td>

          </tr>
        </tbody>
      </table>

Support for messaging components varies by channel.

Before you begin:

- From the Messaging Component page in Setup, [create an enhanced link messaging component](https://help.salesforce.com/s/articleView?id=service.messaging_components_enhanced_link.htm&type=5&language=en_US).
- If you’ve added parameters to your messaging component to use dynamic inputs to customize your enhanced link, create an Apex class or flow to generate session-specific inputs. Customizations can include showing different images or leading to different URLs.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)

Note These instructions assume that you use a dedicated Apex class or flow to populate the messaging component. But you can use variables from anywhere in your bot, as long as they’re of the same object type specified in the messaging component.

1. From the Einstein Bots Setup page, select the bot you want to use to send an enhanced link.
2. From the Bot Builder, click **Dialogs**, and then select the dialog that you want to use to send an enhanced link.
3. If you’ve added parameters to your messaging component to customize your enhanced link, add an Apex class or flow to your dialog.
    1. From the Dialog Component Library, drag the **Apex** or **Flow** action dialog step onto the canvas.
    2. In the Step Properties panel, select the Apex class or flow associated with the enhanced link component.
    3. For each output, create or select a bot variable to store the output of the Apex class or flow. You’ll reference these variables again in the Enhanced Link dialog step to customize the enhanced link.
4. From the Dialog Component Library, drag the **Enhanced Link** dialog step onto the canvas.
5. In the Step Properties panel, enter the name of your messaging component to search for and select it. If you don’t see your link, refresh the builder and try again.
6. If you’ve added parameters to your messaging component to customize your enhanced link, for each input parameter, specify a bot variable. In most cases, specify the same output variables you created in the previous Apex or Flow action steps in the corresponding input parameter fields.
7. Save your changes.

![An enhanced link dialog step with an enhanced link messaging component selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/bots/bot_service_link_enhanced.png)

#### See Also

- [Compare Messaging Channel Capabilities](https://help.salesforce.com/s/articleView?id=service.livemessage_managed_package_lex_differences.htm&language=en_US)
- [Considerations for Messaging Components](https://help.salesforce.com/s/articleView?id=service.messaging_components_considerations.htm&language=en_US)
- [Considerations for Messaging Components in Enhanced Bots](https://help.salesforce.com/s/articleView?id=service.bots_service_enhanced_considerations.htm&release=264.0.0&type=5 "Carefully review these considerations before setting up Enhanced Bots.")