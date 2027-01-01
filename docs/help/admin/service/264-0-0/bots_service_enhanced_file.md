---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 69aa7eb9de5ae8a5ae16541df5e0a91a4445f319b0eba5bb3f10690bbf9f70de
title: Send a File with Static Content from an Enhanced Bot
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/bots_service_enhanced_file.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.bots_service_enhanced_file.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7c302ed2f8dca6333549321d68a93c99e6c52ad3c580840f262d56b217bac6f
description: Send a static file as a bot message. For example, send a PDF of a form or schedule for an event. Or send an image to help with instructions or troubleshooting.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Send a File with Static Content from an Enhanced Bot

Send a static file as a bot message. For example, send a PDF of a form or schedule for an event. Or send an image to help with instructions or troubleshooting.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a> for Einstein Bots.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&amp;language=en_US" target="_blank">View supported editions</a> for Messaging.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d74859e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d74859e64 ">To build and manage Einstein Bots:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74859e64 ">
              <p>Customize Application</p>
              <p>OR</p>
              <p>Modify Metadata</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Manage Bots</p>
            </td>

          </tr>
        </tbody>
      </table>

Supported file types and sizes vary by channel. See [Send Images and Files in Messaging Sessions](https://help.salesforce.com/s/articleView?id=service.livemessage_agent_send_files.htm&type=5&language=en_US).

1. Upload a file from your computer or from Salesforce as an asset file.
    1. From Files home, go to **Libraries** | **Asset Library**.
    2. Click **Upload Asset File**. The file selector opens to let you upload a new file or select an existing file to make into an asset.
    3. Enter a file name and an API name.
    4. To make the file visible to customers outside of your organization, select **Let guest users see this asset file on public and login pages**.
    5. Optionally, to make the file visible to your internal employees, select **Make asset file available to Salesforce org users**.
    6. Save your changes. Your asset file is saved to the Asset Library and displays an Asset File label.
2. Navigate to the Bot Builder. Click **Dialogs**, and then select the dialog that you want to send a file from.
3. From the Dialog Component Library, drag the **File** dialog step onto the canvas.
4. In the Step Properties panel, in the File Interaction field, select **Send File**.
5. In the File Name field, enter the name of your file to search for and select it. The search bar shows asset files only. If you don’t see your file, refresh the builder and try again.
6. Save your changes. Then when you’re ready, activate your bot.

![A File dialog step and Step Properties panel configured to send a file](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/bots/bots_service_outbound_file.png)