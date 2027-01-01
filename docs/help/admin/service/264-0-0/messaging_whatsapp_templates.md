---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 10beee83910dfacf483590b8d10d6127e49b7fbfc4a36d8b01fcb51f9a3b13b5
title: Send Template-Based Automated Messages in WhatsApp
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/messaging_whatsapp_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.messaging_whatsapp_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb396b2025dc4107bf49ddd6d0743ff41c5082868d7d482ea129259311647d3a
description: Using a flow, automatically send customers template-based messages in enhanced WhatsApp channels to update them about cases, orders, or something else. Unlike freeform WhatsApp messages, template-based messages can be sent to opted-in customers at any time regardless of when the customer last sent a message.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Send Template-Based Automated Messages in WhatsApp

Using a flow, automatically send customers template-based messages in enhanced WhatsApp channels to update them about cases, orders, or something else. Unlike freeform WhatsApp messages, template-based messages can be sent to opted-in customers at any time regardless of when the customer last sent a message.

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
            <a name="messaging_whatsapp_templates__d797e559"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="messaging_whatsapp_templates__d797e559" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            <strong>This article applies to:</strong>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced WhatsApp channels</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/crossmark.png" alt="X icon"></span>
            <strong>This article doesn’t apply to:</strong>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced In-App Chat, Enhanced Web Chat v1, Enhanced Web Chat v2, Enhanced
            Facebook Messenger, Enhanced SMS, Enhanced Apple Messages for Business, Enhanced LINE,
            and Bring Your Own Channel</td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)

Note This feature requires the WhatsApp Outbound Messages SKU. You can create and use up to 250 templates for one WhatsApp Business account.

## Creating WhatsApp Templates in Salesforce

Any automated message that you send in an enhanced WhatsApp channel must be based on a template that WhatsApp has approved. Each message template is language- and country-specific.

To use a template in enhanced WhatsApp channels, create a notification messaging component in Salesforce and then add an External Template format to create the WhatsApp template. Activate the messaging component to submit the template to Meta for approval. Approval usually just takes up to a day. When it’s approved, set up a flow to send the templated message. For detailed steps, see [Send Automated Messages in Enhanced Messaging Channels](https://help.salesforce.com/s/articleView?id=service.messaging_automated_enhanced.htm&language=en_US).

## How Template Categories Work

When you submit a WhatsApp template for approval, you must select one of WhatsApp’s three official template categories for your template. View these categories and their subcategories in the [Meta documentation](https://developers.facebook.com/docs/whatsapp/updates-to-pricing/new-template-guidelines). In Salesforce, you can create templates with the Utility or Marketing categories–Authentication isn’t supported.

## Migrating Message Templates

Each WhatsApp template that you create is associated with a WhatsApp Business account (WABA). If you’re upgrading or migrating to an enhanced WhatsApp channel from a standard channel or other business service provider, you can copy the templates from your original WABA to the WABA associated with your enhanced channel. Template copying occurs on your channel’s record home page in Setup, in the Message Templates section.

If a template fails to be copied to the destination WABA that you specify, recreate the template in Salesforce.

#### See Also

- [_Meta Documentation:_ Create message templates for your WhatsApp Business account](https://www.facebook.com/business/help/2055875911147364?id=2129163877102343)
- [_Meta Documentation:_ Template Categorization](https://developers.facebook.com/docs/whatsapp/updates-to-pricing/new-template-guidelines)
- [_Meta Documentation:_ Template Guidelines](https://developers.facebook.com/docs/whatsapp/message-templates/guidelines/)