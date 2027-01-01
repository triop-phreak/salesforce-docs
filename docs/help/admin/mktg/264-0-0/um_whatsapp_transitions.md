---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d857aef0b771a668dc7df6bdc890e01000dcf4d5ef2fd3d2f0b58c14ecac09b
title: How Conversation Transitions Work in WhatsApp Unified Messaging
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_whatsapp_transitions.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_whatsapp_transitions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f362362d0cad7a9adc121d1ad07c9cb2da705634cf05cf19b03c04ec684e41c0
description: With Unified Messaging, a marketing interaction and a service interaction can occur in the same WhatsApp conversation between a customer and your business.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# How Conversation Transitions Work in WhatsApp Unified Messaging

With Unified Messaging, a marketing interaction and a service interaction can occur in the same WhatsApp conversation between a customer and your business.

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

## Marketing-to-Service Transitions

Unified WhatsApp often follows a workflow in which an outbound marketing campaign is sent to a customer. When the customer replies with anything other than a pre-defined marketing keyword that would keep them in the campaign journey or if your org doesn't have Marketing Cloud Next set up, their response is routed to Service Cloud for support.

## What Determines a Conversation's Default Context

You control the default cloud that receives an inbound, customer-initiated Unified WhatsApp message. We recommend using Digital Engagement (also known as Service Cloud) as the default, even if you've also connected Marketing Cloud Engagement or Marketing Cloud Next to your Unified WhatsApp channel. Typically, an inbound, customer-initiated message requires agent or service rep support, as opposed to being routed through a marketing campaign. You can view your default app setting by clicking a number on the Your Numbers page in Setup and finding the Default Routing section.

![Default Application for Incoming Messaging field with Serv -ice selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-unified_messaging-264-0-0-production-enus/b99c6e61-18ca-4a1a-bfc5-4998557cc782/unified_messaging/images/default_routing_dropdown.png)

Alternatively, you can select Marketing as your default app to treat all incoming interactions as marketing first. Incoming interactions are then routed by a marketing flow (Marketing Cloud Next) or a journey (Marketing Cloud Engagement) if the user isn't involved in an open Service Cloud messaging session. Learn more at Set Your Default Cloud and Routing Options for Unified WhatsApp.