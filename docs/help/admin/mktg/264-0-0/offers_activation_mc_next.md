---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f155369788467bb1f8e673e97772f4b3bb9b02cdc43d94c3b7b2a8251eb872c6
title: Send Offer Messages from Marketing Cloud Next with Outbound Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/offers_activation_mc_next.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.offers_activation_mc_next.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 807b3822d85e553c94674fa44f1317a1370fbb9348a5a9353315333fc1b40cc7
description: Marketing managers get communication templates with an offer launch message and a follow-up reminder message for email, SMS, push notification, and WhatsApp channels. After an offer is ready for activation, marketing managers can create an outbound engagement to automate message delivery to offer target audiences.
products:
  - Marketing
release: "264"
---
# Send Offer Messages from Marketing Cloud Next with Outbound Engagement

Marketing managers get communication templates with an offer launch message and a follow-up reminder message for email, SMS, push notification, and WhatsApp channels. After an offer is ready for activation, marketing managers can create an outbound engagement to automate message delivery to offer target audiences.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Real-Time Offer Management and Marketing Cloud Next</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12883e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12883e60 ">To create an outbound engagement for offers:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12883e60 ">
              <p>Offer Designer permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View and Edit permissions on Outbound
                Engagement Content Resource</p>
            </td>

          </tr>
        </tbody>
      </table>

Before marketing managers can use outbound engagement to send offer messages, admins must [set up Marketing Cloud Next for Offers](https://help.salesforce.com/s/articleView?id=mktg.offers_setup_communication_mc_next.htm&release=264.0.0&type=5 "Set up Marketing Cloud Next and Outbound Engagement to empower marketing managers to automate the process of sending offer messages across email, SMS, push notification, and WhatsApp channels with minimal effort.").

1. From the Outbound Engagement component, click **Start**.
2. Select the offer launch template for the channel that you want to send, and click **Next**.
    
    Templates are available for **Offer Launch Emails**, **Offer Launch SMS**, **Offer Launch Push Notifications**, and **Offer Launch WhatsApp Messages**. Create a separate outbound engagement for each channel that you want to use.
3. Enter the details of the campaign.
4. For target audience:
    
    1. From Audience Type, select **Specific Segment**.
    2. From Data Cloud Segment, select the offer target audiences to send messages to.
    
    You can't select segments other than the ones that are selected as the offer target audience.
5. Click **Done**.
    
    It takes a couple of minutes to create the campaign and the flow that sends the offer messages. After the campaign is created, you’re redirected to the campaign page.
6. From the Flows tab, you can:
    
    1. Open the flow that sends the offer messages and customize the flow logic based on the offer's activation requirements.
    2. Edit the messages and customize them based on your company's branding, voice, and tone.
        
        To personalize the content of the message, select the target offer and offer treatment, and then use its fields, such as Offer Heading, Offer Body, and Call to Action Text, in the message. If you update the offer treatment later, the message automatically reflects the change the next time it's sent. See [Create Channel-Specific Communication Content for Targeted Outreach](https://help.salesforce.com/s/articleView?id=mktg.offers_treatment.htm&release=264.0.0&type=5 "After creating an offer, marketing managers can use the Treatment Designer to create tailored content for different delivery channels. Define headings, body text, and call-to-action details to optimize your offer messaging for various customer touchpoints.").
    
    See [Brand Your Content in Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_brand.htm&language=en_US), [Personalize Marketing Content](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_personalization.htm&language=en_US), and [Create and Manage a Campaign Flow in Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=mktg.mktg_campaigns_working.htm&language=en_US).
7. After your flow and its messages are ready, activate the flow.

After the campaign flow is active, messages are automatically sent to the target audience based on the flow configuration.