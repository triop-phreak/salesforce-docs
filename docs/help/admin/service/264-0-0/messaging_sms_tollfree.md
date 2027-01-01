---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e5849aebcdcb67401c1dcce92645529109a34879e9c10d29edd5bceb9a50ec5e
title: Create Toll-Free Long Code Channels (US)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/messaging_sms_tollfree.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.messaging_sms_tollfree.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c5cbac2a9a3b1b7bdc8eb4e1e67588fdc2f28df0a911c264faaba5d50427ed1
description: Create one or more SMS channels in Salesforce linked to toll-free long code numbers in Service Cloud. Make it easier for customers to reach you by giving them different phone numbers for different departments or campaigns. This improves call routing and can boost lead generation by making it easier for customers to connect with the correct person quickly.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Create Toll-Free Long Code Channels (US)

Create one or more SMS channels in Salesforce linked to toll-free long code numbers in Service Cloud. Make it easier for customers to reach you by giving them different phone numbers for different departments or campaigns. This improves call routing and can boost lead generation by making it easier for customers to connect with the correct person quickly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions.</a></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a name="messaging_sms_tollfree__d437e672"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="messaging_sms_tollfree__d437e672" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
              <strong>This article applies to:</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced SMS channels</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/crossmark.png" alt="X icon"></span>
              <strong>This article doesn’t apply to:</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced In-App Chat, Enhanced Web Chat v1, Enhanced Web Chat v2, Enhanced
              WhatsApp, Enhanced Facebook Messenger, Enhanced Apple Messages for Business, Enhanced
              LINE, and Bring Your Own Channel</td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d33868e96">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33868e96 ">To set up Messaging:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33868e96 ">Configure Messaging</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33868e96 ">To view SMS channels:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33868e96 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33868e96 ">To create SMS channels:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33868e96 ">
              <p>System Administrator AND Configure Messaging</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">Configure Messaging AND Customize
                Application AND Manage Auth. Providers AND View Setup and Configuration AND Modify All
                Data</p>
            </td>

          </tr>
        </tbody>
      </table>

Toll-free long code channels are supported only in the United States. If you have the Agentforce Contact Center Digital add-on, you need country-specific setup and lease licenses to request new codes.

## Request Toll-Free Numbers

To request a toll-free number from Salesforce for a new enhanced SMS channel, follow these steps.

1. From Setup, in the Quick Find box, enter Messaging Settings and select **Messaging Settings**.
2. Click **New SMS Channel**.
3. Select a country and for Code Type, select **Toll-Free**. Click **Next**.
4. Click **Request Toll-Free Numbers** and then click **Next**.
5. Click **+** to indicate the quantity of toll-free numbers you require and then click **Next**. Review the numbers that Salesforce will provide to you.
6. Click **Download Verification Form**. Use this form to verify the toll-free numbers that Salesforce provided.
7. Click **Submit**.

## Verify Toll-Free Numbers

After Salesforce provides you with toll-free numbers, verify them.

1. From Setup, in the Quick Find box, enter Messaging Settings and select **Messaging Settings**.
2. Click **New SMS Channel**.
3. Select a country and for Code Type, select **Toll-Free**. Click **Next**.
4. Click **Verify Toll-Free Numbers** and then click **Next**.
5. Click **Upload Verification Form**. If you completed the verification form while requesting toll-free numbers, use the same form and upload it for verification. Or, click **Download Form Again** and upload for verification.
6. Click **Submit**.

## Migrate Toll-Free Numbers

To migrate a toll-free number that you own into Salesforce, follow these steps.

1. From Setup, in the Quick Find box, enter Messaging Settings and select **Messaging Settings**.
2. Click **New SMS Channel**.
3. Select a country and for Code Type, select **Toll-Free**, and then click **Next**.
4. Click **Migrate Toll-Free Numbers**, and then click **Next**.
5. Click **Download Migration Form** and fill in the details.
6. Click **Download Letter of Authorization** and fill in the details.
7. Click **Upload Completed Forms**. Upload both the Migration Form and the Letter of Authorization.
8. Click **Submit**.

## Monitor Submitted Requests

The **SMS Code Requests** tab on the Messaging Settings page contains a list of SMS codes that you requested. For each record, click **View Submitted Form** to see the code requests that you submitted. If you don't see a request, refresh the SMS Code Requests tab and All Channels tab.

After the status of your SMS code request changes to Ready or Completed, [convert the SMS code to SMS channel](https://help.salesforce.com/s/articleView?id=service.messaging_sms_codes_to_channels.htm&release=264.0.0&type=5 "You can convert your approved SMS codes to SMS channels in bulk or individually without raising a support ticket with Salesforce.") and [activate the channel](https://help.salesforce.com/s/articleView?id=service.messaging_activate_deactivate.htm&release=264.0.0&type=5 "Several types of enhanced Messaging channels in Service Cloud include the option to activate, deactivate, or refresh the channel. These options give you more control over when a channel goes live. Review tips for activating a channel, deactivating a channel, and refreshing a channel’s connection to an external messaging app such as WhatsApp.").

If you ask Salesforce to enable an existing phone number for use with Messaging, the phone number is activated after you complete the Messaging setup instructions. Not all phone numbers can be enabled. When Salesforce receives your signed Letter of Authorization, your phone number will be enabled within three business days for 1-800 numbers and one business day for all other numbers.