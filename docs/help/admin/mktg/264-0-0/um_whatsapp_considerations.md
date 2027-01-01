---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b20206f8bcd538c7fbcec4637b3011379fd3d06aad8f9125fda212c746acd668
title: Considerations for WhatsApp Unified Messaging
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_whatsapp_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_whatsapp_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fcbda00a6c13e5210ab429bce07b5ac1aa554ed540a03b3a6f88aef8983e3bf0
description: Review these important considerations before setting up WhatsApp Unified Messaging.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Considerations for WhatsApp Unified Messaging

Review these important considerations before setting up WhatsApp Unified Messaging.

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

- Unified Messaging is supported in a sandbox that's created after May 9, 2025.
    - Meta doesn't support business-to-business messaging.
- We don't support associating a single WABA with more than one Salesforce org. For optimal performance, don't reuse a WABA across multiple Salesforce orgs. A sandbox and a production org are considered two separate orgs.
    - Due to Meta's rules and regulations, some messages that you send might not be delivered to your customers. For example, a message isn't delivered if the customer blocked your phone number, hasn't been online for 30 days, or is in a restricted or sanctioned country. In certain situations, Meta doesn't disclose the reason for non-delivery due to privacy and policy reasons. For more information and potential workarounds, see [WhatsApp Cloud API Support](https://developers.facebook.com/docs/whatsapp/cloud-api/support/#message-not-delivered).
- Salesforce ensures system integrity by moving messages that cannot be processed after maximum retry attempts to a secure Dead Letter Queue (DLQ) for manual intervention and root-cause analysis. To maintain conversational relevance and performance, any message exceeding a 24-hour processing window will be automatically expired and purged from the queue.
- The enhanced conversation component in the Service console doesn’t render all marketing template messages. The only supported marketing templates that display in the enhanced conversation component are:
    - Quick reply
    - Phone number
    - Copy code
    - URL
    - Voice call