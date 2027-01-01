---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b1221e5d1d584719506edc984e10a3040ba85fe96c4ea8e468576d2d0993277
title: Route Apple Messages Inquiries by Intent and Group
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/messaging_apple_routing.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.messaging_apple_routing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: acc0e70a9a3d4f5d12f0f64607885d59352864affb6cbdfea7974243be1d9bec
description: Provide more efficient, personalized service by routing inquiries sent in Apple Messages based on their origin. For example, if your mobile app includes two buttons—”Get Tech Support” and “Get Help Changing Plans”—route customers to your support team if they click the first button, and to your sales team if they click the second button.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Route Apple Messages Inquiries by Intent and Group

Provide more efficient, personalized service by routing inquiries sent in Apple Messages based on their origin. For example, if your mobile app includes two buttons—”Get Tech Support” and “Get Help Changing Plans”—route customers to your support team if they click the first button, and to your sales team if they click the second button.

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
              <a name="messaging_apple_routing__d871e1047"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="messaging_apple_routing__d871e1047" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
              <strong>This article applies to:</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced Apple Messages for Business channels</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/crossmark.png" alt="X icon"></span>
              <strong>This article doesn’t apply to:</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced In-App Chat, Enhanced Web Chat v1, Enhanced Web Chat v2, Enhanced
              WhatsApp, Enhanced Facebook Messenger, Enhanced SMS, Enhanced LINE, and Bring Your Own
              Channel</td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d65489e95">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d65489e95 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65489e95 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d65489e95 ">To set up and edit Messaging channels:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65489e95 ">Configure Messaging</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d65489e95 ">To view channels:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65489e95 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

When you add a custom button to a mobile app or website that lets customers contact you in Apple Messages, you can add variables to the button link that give Salesforce clues about the conversation’s origin. The intent variable represents the customer’s intent (such as getting tech support), while the group variable represents the department that’s best qualified to handle the inquiry. You can then reference one or both of these variables in an Omni-Channel flow so that messaging sessions with a particular intent are routed to a particular queue or bot experience.

## Step 1: Set Up Your Links

Configure a link that leads to your Apple Messages for Business channel, and add the link to a website or mobile app. 

Here’s an example link: `https://bcrw.apple.com/urn:biz:9c231233-d943-482a-b913-7c625ba19988?biz-intent-id=tech_question&biz-group-id=general_support&body=Get%20Tech%20Support`

This example link includes the following variables.

  
| Variable | Value | Variable Purpose |
| --- | --- | --- |
| body | Get%20Tech%20Support | Defines the link text—in this case, **Get Tech Support**. |
| biz-intent-id | tech\_question | Represents the customer’s intent. |
| biz-group-id | general\_support | Represents the department that’s best qualified to handle the inquiry. |

For details, see the Apple documentation: [Group and Intent ID-based Routing](https://register.apple.com/resources/messages/msp-rest-api/common-specs#group-and-intent-id-based-routing).

## Step 2: Configure Your Omni-Channel Flow

Design an Omni-Channel flow that routes messages based on intent ID, group ID, or both.

1. When creating your Apple Messages for Business channel, select a routing type of **Omni-Flow** and select the flow that will control routing for your channel.
2. Update the Omni-Channel flow to include intent- or group-based routing.
    1. Add two flow input variables named intentId and groupId.
        
        ![Edit Variable screen](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/messaging/apple_route_1.png)
    2. Add flow decisions that reference these variables. For example, this decision is based on the intentId variable. The Default Outcome can handle scenarios where the intentId is blank.
        
        ![Edit Decision flow window](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/messaging/apple_route_2.png)

## Step 3: Map the Variables to Your Channel

Map the Intent and Group parameters to your flow variables. 

1. On the Messaging Settings page, click the name of your Apple Messages for Business channel.
2. In the Parameter Mappings section, click **New**.
3. For Parameter, select **Intent** or **Group**, which are automatically available as standard parameters.
4. For Flow Variable Name, enter the name of the flow variable you created: **intentId** or **groupId**.
5. Save your changes.

![Parameter Mappings section](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/messaging/apple_route_3.png)

When an Apple Messages for Business session is created in your channel in the future, it will be routed according to your flow’s logic.