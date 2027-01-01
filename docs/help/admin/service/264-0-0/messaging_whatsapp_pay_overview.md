---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cae29877434429d7c0db2a108cf0a73c9ed94ede5399cb6ec765933349eaae7d
title: WhatsApp Pay
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/messaging_whatsapp_pay_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.messaging_whatsapp_pay_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2290312af4ff01c4f2fde8108b51a577f1560078cecaefa4ea782a4c64715be
description: Process your payments instantly and seamlessly in WhatsApp while having a conversation with your customer.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# WhatsApp Pay

Process your payments instantly and seamlessly in WhatsApp while having a conversation with your customer.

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
            <a name="messaging_whatsapp_pay_overview__d938e1103"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="messaging_whatsapp_pay_overview__d938e1103" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            <strong>This article applies to:</strong>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced WhatsApp</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/crossmark.png" alt="X icon"></span>
            <strong>This article doesn’t apply to:</strong>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced In-App Chat, Enhanced Web Chat v1, Enhanced Web Chat v2, Enhanced Apple
            Messages for Business channels, Enhanced Facebook Messenger, Enhanced SMS, Enhanced
            LINE, and Bring Your Own Channel</td>

        </tr>
      </tbody>
    </table>

The Payment Messaging Component supports payments that use WhatsApp. Sales reps can send secured direct payment requests to customers. Customers can complete the transaction immediately without leaving the conversation, boosting your conversion, and improving the customer experience.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)

Note Salesforce isn't liable for any payment failures. If there’s a payment failure, Meta recommends that you contact the payment provider to resolve the issue.

## Supported Payment Methods and Types

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)

Note You can't use WhatsApp payment messages as automatically triggered outbound messages. Service representatives have to send these messages manually, as bots or Agentforce don't support this feature.