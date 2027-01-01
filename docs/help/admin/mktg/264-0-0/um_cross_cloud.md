---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b490b19760439da1bd545f4850ad838710e110e68a3d02bfa97ec68c466a2fba
title: Establish the Cross-Cloud Relationship in Unified WhatsApp
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_cross_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_cross_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64242259492acdf3bb58c988bd694cf1cb9addfbf02cdf50d5fd41f514ab22cb
description: Unified WhatsApp allows outbound marketing campaigns through Marketing Cloud Next (MCN), Marketing Cloud Engagement (MCE), or both. Unified WhatsApp allows AI agents, bots, or service reps to field inbound messages with Service Cloud's Digital Engagement (DE). Set capabilities and a default cloud to choose where outbound conversations originate from and how inbound conversations are handled.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Establish the Cross-Cloud Relationship in Unified WhatsApp

Unified WhatsApp allows outbound marketing campaigns through Marketing Cloud Next (MCN), Marketing Cloud Engagement (MCE), or both. Unified WhatsApp allows AI agents, bots, or service reps to field inbound messages with Service Cloud's Digital Engagement (DE). Set capabilities and a default cloud to choose where outbound conversations originate from and how inbound conversations are handled.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: </p>
              <ul>
                <li><strong>Enterprise</strong> and <strong>Unlimited</strong> Editions for Service Cloud</li>

                <li><strong>Growth</strong> or <strong>Advanced</strong> Editions Marketing Cloud Next</li>

                <li><strong>Pro+</strong>, <strong>Corporate+</strong>, and <strong>Enterprise+</strong> Editions for Marketing
                  Cloud Engagement</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-unified_messaging-264-0-0-production-enus/b99c6e61-18ca-4a1a-bfc5-4998557cc782/images/icon_note.png)

Note Marketing Cloud Next is Salesforce's new marketing product. We recommend upgrading from Marketing Cloud Engagement to Marketing Cloud Next to enjoy the latest features and enhancements to marketing at Salesforce.

## Enable Business-Initiated Outbound for MCN and DE

Configure the Customer Conversation Engagement capability to allow business-initiated outbound conversations from MCN or DE.

1. In Setup, in the Quick Find box, enter Your Numbers, and select **Your Numbers**.
2. Under the Messaging Platform Key, select the number associated with your WhatsApp Business Account.
3. Click the **Consent** tab.
4. Enter Opt-In Keywords and an Opt-In Confirmation Message, and save your changes.
5. Under the Details tab for your number, in the Capabilities section, click **Configure** next to **Business-Initiated Messaging – Marketing Cloud Next & Digital Engagement** . To send a business-initiated outbound message, you must have the end-user's explicit opt-in consent.

## Connect to MCE

MCE is Salesforce's legacy marketing product. We recommend upgrading from MCE to MCN to enjoy the latest features and enhancements to marketing at Salesforce.

Before activating the capability for MCE, [connect Data Cloud to MCE](https://help.salesforce.com/s/articleView?id=data.c360_a_set_up_marketing_cloud_connection.htm&language=en_US).

1. In Setup, in the Quick Find box, enter Your Numbers, and select **Your Numbers**.
2. Under Messaging Platform Key, select the number associated with your WhatsApp Business Account.
3. Click the **Consent** tab.
4. Enter Opt-In Keywords and an Opt-In Confirmation Message, and save your changes.
5. Under the Details tab for your number, in the Capabilities section, click **Configure** next to **Messaging with Marketing Cloud Engagement**. This allows business-initiated outbound and customer-initiated inbound with MCE.
6. Select an Enterprise ID and Business Unit, then click **Save**.
7. Click **Activate**.

## Enable Customer-Initiated Inbound Messages in DE

Connect Unified WhatsApp customers to Service Cloud agents, bots, reps, or a combination. The Agent and Bot Conversational Support capability enables user-initiated inbound messages in DE.

Before you take this step, we recommend [completing Service Cloud Setup for Unified WhatsApp](https://help.salesforce.com/s/articleView?id=service.livemessage_intro.htm&language=en_US). This establishes your routing type as Omni-Queue, Omni-Flow, or User, and helps you create the queue, flow, or user that you'll select in these steps.

1. In Setup, in the Quick Find box, enter Your Numbers, and select **Your Numbers**.
2. Under Messaging Platform Key, select the number associated with your WhatsApp Business Account.
3. Under Capabilities, locate **Customer-initiated Conversational Messaging – Digital Engagement**, and click the corresponding **Configure** option.
4. To offer business-initiated outbound, click the configuration option for the **Business-Initiated Messaging – Marketing Cloud Next & Digital Engagement** capability.
5. You're taken to the Messaging Channel for Unified WhatsApp, where you should locate the Omni-Channel Routing section.
6. Choose a Routing Type: **Omni-Queue**, **Omni-Flow**, or **User**. Select the corresponding queue, flow, or user in the field that your selection generates.
7. Save your changes.
8. Repeat steps 2 and 3 to return to the Capabilities section, and click **Activate** on **Customer-initiated Conversational Messaging – Digital Engagement**.
    
    Customer-initiated Conversational Messaging – Digital Engagement
    
    If **Activate** isn't available or doesn't work, return to the Messaging Settings landing page in Setup, and toggle Messaging off, and then on.