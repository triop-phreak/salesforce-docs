---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 30334c2fb016c603a29705f44516e6f0e29d862e9e19df69ead82af1735381be
title: Connect to Data 360 for Unified Messaging
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_enable_channel.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_enable_channel.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 385d4a7a174b3af088016347292493315fde573116b46318644fb8d828602665
description: Before you can send messages, connect to Data 360 and deploy the required data kits. A data kit is similar to a managed package, and it contains everything that you need to get started. Use a data kit to create data streams, which establish the relationships that are required to track engagement and honor consent. Create a Data 360 connection for each channel that you plan to use.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Connect to Data 360 for Unified Messaging

Before you can send messages, connect to Data 360 and deploy the required data kits. A data kit is similar to a managed package, and it contains everything that you need to get started. Use a data kit to create data streams, which establish the relationships that are required to track engagement and honor consent. Create a Data 360 connection for each channel that you plan to use.

### Required Editions

To process data correctly, preserve field visibility for the Data Cloud Salesforce Connector permission set. Visibility can change when you delete a field, change the permissions on a field, or change the API name for a custom field.

For best performance in Unified WhatsApp, [keep your data kits up to date](https://issues.salesforce.com/issue/a028c00000zLWs0/).

Before connecting, choose how to [track and store data privacy preferences](https://help.salesforce.com/s/articleView?id=platform.individuals_setup_data_privacy.htm&type=5&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Lightning Experience</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Unified Messaging for Email, SMS, and RCS is available in: <span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions for Service Cloud AND Enterprise and Unlimited Editions with Marketing Cloud Next <strong class="uicontrol">Growth</strong> and <strong class="uicontrol">Advanced</strong> Editions</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Unified Messaging for WhatsApp is available in: <span><strong class="uicontrol">Enterprise</strong>&nbsp;and&nbsp;<strong class="uicontrol">Unlimited</strong> Editions for Marketing Cloud Engagement <strong class="uicontrol">Growth</strong> and <strong class="uicontrol">Advanced</strong> Editions</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not supported in <span>Government Cloud Plus</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27796e131">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27796e131 ">To install the Consent Data Cloud package:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27796e131 ">Read and View All Records on Communication Subscriptions, Communication
              Subscription Channel Types, and Engagement Channel Types</td>

          </tr>
        </tbody>
      </table>

Each unified channel type requires two data kits. One package relates to consent settings, and the other relates to channel engagement data. You can install both at the same time, or you can install each one separately.

1. From Setup, in the Quick Find box, enter Unified Messaging, and then select the channel that you want to configure.
2. Locate the Channel Setup section for your channel, and then click **Install**.
    - For the Email channel, install the data kits as part of the Marketing Cloud Next setup process.
    - For the SMS channel, find the data kits at SMS Codes in the SMS section of Unified Messaging.
    - For the WhatsApp channel, find the data kits at Your Numbers in the WhatsApp section of Unified Messaging.
    - For the RCS channel, find the data kits at RCS Sender Agents page in the RCS section of Unified Messaging.
3. After the installation completes, click **Done**.

The required data streams are now connected in Data 360.