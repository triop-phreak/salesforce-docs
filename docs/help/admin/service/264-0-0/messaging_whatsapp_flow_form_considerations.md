---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 21762d1bc349166f66d2f6698f2e0fa7754dff6fadf821b6b957bec23e2f61f0
title: Considerations when Adding a Flow Format to a Form
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/messaging_whatsapp_flow_form_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.messaging_whatsapp_flow_form_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b972329d5355ea87cd81f6f0da449f6acc8d0f18a79becfd450f89f022d22706
description: Keep these considerations in mind when you add a Flow format to a form messaging component.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Considerations when Adding a Flow Format to a Form

Keep these considerations in mind when you add a Flow format to a form messaging component.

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
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            <strong>This article applies to:</strong>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced WhatsApp channels</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/crossmark.png" alt="X icon"></span>
            <strong>This article doesn’t apply to:</strong>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced In-App Chat, Enhanced Web Chat v1, Enhanced Web Chat v2, Standard and Enhanced
            Facebook Messenger, Standard and Enhanced SMS, Enhanced Apple Messages for Business, Enhanced
            LINE, and Bring Your Own Channel</td>

        </tr>
      </tbody>
    </table>

- The WhatsApp Flow truncates text that exceeds the maximum number of characters. For example, the title for a Dropdown content type shows ellipses because the text exceeds the 20-character limit.
    
    ![WhatsApp form with truncated text.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/messaging/messaging_dynamic_whatsapp_flow_char_limitation.png)
- If you add an image that exceeds the maximum file size, you can’t activate the Form messaging component.
- If a customer submits the form after the messaging session ends, Salesforce captures the response and saves it to the record. The response isn’t routed to a service rep. In the Service Console, it appears as a reply to the original form request.

For the character and image size limits, see [Components](https://developers.facebook.com/docs/whatsapp/flows/reference/components/#text) in the Meta documentation.