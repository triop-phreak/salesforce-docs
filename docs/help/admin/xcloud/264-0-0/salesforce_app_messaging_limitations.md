---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4fd5f43ba53b46310fee9e3ae6c79ba6d07f8cdc854d8d4152bd7a90544d8629
title: Considerations and Limitations for Messaging in the Salesforce Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/salesforce_app_messaging_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_messaging_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cebd0f65b73c3610b59e1bf5143393b59a89295627f54095b14746b66e5e46a9
description: Before starting your setup process, review the considerations and limitations for using the Salesforce mobile app when messaging customers.
products:
  - Mobile App Mobile App Mobile App
  - Cross Cloud Cross Cloud Cross Cloud
release: "264"
---
# Considerations and Limitations for Messaging in the Salesforce Mobile App

Before starting your setup process, review the considerations and limitations for using the Salesforce mobile app when messaging customers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;">Available in: Lightning Experience. <a href="https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View
              required editions.</a></td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app-264-0-0-production-enus/d972faf6-b768-4321-bd04-1fbdb8ea2ef4/resources-global/_corporate/images/checkmark.png" alt="Checkmark icon indicating true"></span>
            <strong>This article applies to:</strong>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Messaging for In-App, Messaging for Web, enhanced WhatsApp, enhanced Facebook
            Messenger, enhanced SMS, enhanced Apple Messages for Business, enhanced LINE, Bring
            Your Own Channel, and Bring Your Own Channel for CCaaS</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <a name="salesforce_app_messaging_limitations__image_pmm_khg_5cc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="salesforce_app_messaging_limitations__image_pmm_khg_5cc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app-264-0-0-production-enus/d972faf6-b768-4321-bd04-1fbdb8ea2ef4/resources-global/_corporate/images/crossmark.png" alt="X"></span>
            <strong>This article doesn’t apply to:</strong>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Standard WhatsApp, standard Facebook Messenger, and standard SMS channels</td>

        </tr>
      </tbody>
    </table>

- From mobile messaging, agents can: Send messages; transfer messages to other agents, bots or queues; send messaging components; send voice notes; and attach files.
- From the mobile app, agents can’t: Conference; flag a supervisor; send quick text; and send emojis.
- Enhanced Omni is required.
- To use business-initiated outbound messaging, you’re not required to log into the Omni widget first.
- For optimal performance, don't add additional components, beyond the Enhanced Conversation Component, to the mobile app agent console.
- Omni presence statuses don’t work when you’re signed in to the Salesforce app and the desktop site with the same credentials at the same time. Agents must work from one or the other at a given time.
- Drafts are not saved when you navigate away from an active messaging session. For example, if you draft a message, navigate back to omni inbox, and then return to the messaging session, then the draft is not persisted.
- iOS won't render the .ogg WhatsApp voice message format inline in the conversation transcript. Instead, download and listen to the file on the desktop site.