---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e6827829e97b347129a716654c32c4da68eae0bc73b3cda5990d05c14f163d0
title: Set Your Default Cloud and Routing Options for Unified WhatsApp
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_default_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_default_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ba3d72f7c481f3ebcb82963a6d201f4d91ce92e3c49fd1cfc4ba25346f927753
description: Determine how incoming customer messages are directed across Marketing Cloud Engagement (MCE), Marketing Cloud Next (MCN), and Digital Engagement (DE). We recommend that you establish your Unified WhatsApp default app first, and then determine if custom routing logic via a marketing journey (MCN), marketing flow (MCE), or Omni flow (DE) is necessary.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Set Your Default Cloud and Routing Options for Unified WhatsApp

Determine how incoming customer messages are directed across Marketing Cloud Engagement (MCE), Marketing Cloud Next (MCN), and Digital Engagement (DE). We recommend that you establish your Unified WhatsApp default app first, and then determine if custom routing logic via a marketing journey (MCN), marketing flow (MCE), or Omni flow (DE) is necessary.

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

Your inbound routing settings consist of two main options: Setting a default app (MCE, MCN, or DE) to receive messages, and a checkbox to prioritize marketing keywords. If Marketing Cloud Engagement is not enabled in your org, Digital Engagement will be the only default option available, and the marketing keyword checkbox is hidden.

## Understand the Default Inbound Message Flow

When a customer sends an inbound message, the system relies on a specific hierarchy to process it, prioritizing compliance and active conversations over default settings. Fully configured marketing flows (MCN), marketing journeys (MCE), or Omni flows (DE) kick in after the default flow leads the customer there.

![Diagram of the default routing cycle for Unified WhatsApp.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-unified_messaging-264-0-0-production-enus/b99c6e61-18ca-4a1a-bfc5-4998557cc782/unified_messaging/images/uwa_default_routing.png)

1. **Compliance Check:** The system first checks for opt-out compliance keywords. These are processed immediately, closing out the flow. If the message contains an opt-in or help keyword, the system checks for an active ongoing Digital Engagement conversation before processing the compliance action. These keywords are defined in the Consent tab of the settings page for your Unified WhatsApp number.
2. **Active Service Conversations:** If the system detects an active Digital Engagement conversation, the message routes to an agent or Service rep.
3. **Marketing Keywords:** If there isn't an active service conversation, the system checks if the **Allow Marketing Cloud Engagement Reserved Keywords** setting is enabled. If it is enabled and the inbound message matches a reserved keyword set up in MCE or an active journey that applies to the user, the response is sent to Marketing Cloud, which then handles it via a journey.
4. **Active Marketing Flows:** The system then checks if MCN has an available marketing flow to resume.
5. **Default Application:** If MCN isn't enabled or lacks an applicable flow, and you have MCE or DE enabled, the message is routed to the default application you set in your configuration. The default setting acts as the final decision point when the system cannot find an exact action to take for a message. If Digital Engagement is your default, an agent or Service rep conversation may start based on your DE routing logic, and all subsequent messages enter the active conversation Omni-flow.

## Set Your Default Cloud

Choose whether inbound conversations route to Service or Marketing Cloud by default. The Default App for Incoming Messages dropdown options are based on the capability or capabilities that you configured previously. We recommend selecting Digital Engagement as the default because inbound conversations typically require the attention of an agent or Service rep. If MCE is enabled, additionally choose whether marketing keywords can send customers to Marketing Cloud automatically.

1. In Setup, in the Quick Find box, enter Your Numbers, and select **Your Numbers**.
2. Under Messaging Platform Key, select the number associated with your WhatsApp Business Account.
3. Under Default Routing, select **Digital Engagement (recommended)** from the **Default Routing** dropdown field.
4. To automatically send a conversation from Omni-Channel to Journey Builder when a marketing keyword is sent, select **Allow Marketing Cloud Engagement Reserved Keywords**.

## Routing Recipes for Common Customer Scenarios

Depending on your business needs and cost-sensitivity, you can configure your routing logic to support different scenarios. These might include a scenario where marketing broadcasts outbound messages and relies on digital engagement to handle all inbound responses. Or a scenario where you're concurrently running MCE and MCN campaigns, and you clearly define your MCE keywords so that the system knows how to operate. The marketing journeys, marketing flows, or Omni flows that you create beyond the default settings help guide your unique use case.