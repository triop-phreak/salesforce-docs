---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c6289c8284770585ca26b85e35dd2c766d2886dc2ef1072e66130cbeaa76020a
title: Protect Customer Data and Privacy in Messaging
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/livemessage_privacy.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.livemessage_privacy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 606575bb835c4c56451cc6969e287eee19bc73b80102c8af848313154ed62d72
description: Honor your customers’ special requests regarding the handling of their personal data in Service Cloud messaging.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Protect Customer Data and Privacy in Messaging

Honor your customers’ special requests regarding the handling of their personal data in Service Cloud messaging.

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
            <a name="livemessage_privacy__d990e297"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="livemessage_privacy__d990e297" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            <strong>This article applies to:</strong>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced In-App Chat, Enhanced Web Chat v1, Enhanced Web Chat v2, Enhanced
            WhatsApp, Enhanced Facebook Messenger, Enhanced SMS, Enhanced Apple Messages for
            Business, Enhanced LINE, and Bring Your Own Channel</td>

        </tr>
      </tbody>
    </table>

## How Messaging Data is Stored

Salesforce automatically creates and saves a transcript for each messaging session. Messages exchanged with a bot are also stored in the conversation transcripts. To be transparent with your customers, you can include this information in the auto-response shown when customers send a message to your company. Here are a few sample Conversation Acknowledgment messages:

Thanks for your message. A representative will be with you shortly. Just so you know, we may record and track conversations to help improve your experience.

Before we get started, note that your conversations may be stored for quality, training, or other purposes.

This article isn’t legal advice, so to make sure that you address any compliance considerations related to the storage or use of messaging transcripts, check with your legal counsel.

## How You Can Protect Customer Data

Customers might ask your company to handle their data in the following ways.

- Delete personal data associated with a customer who has messaged your company via Messaging.
- Track customers’ approval for how your company interacts with them via Messaging.
- Restrict how Messaging processes personal data.
- Export customer-related data.

Here are several ways to address their requests.

- [Add new fields to objects associated with data privacy](https://help.salesforce.com/s/articleView?id=platform.individuals_fields.htm&type=5&language=en_US). If data privacy fields are added to objects, admins can search for those fields and manually delete personal data. You can also perform global searches for customer data on each object.
- [Export Messaging conversation transcripts](https://help.salesforce.com/s/articleView?id=service.Conversation_transcript_export_1.htm&type=5&language=en_US).
- [Hide or replace sensitive data](https://help.salesforce.com/s/articleView?id=service.messaging_block_sensitive_data.htm&type=5&language=en_US) in messaging sessions and transcripts—for example, hide Social Security numbers.

## Encryption at Rest

In enhanced Messaging channels and Enhanced Chat, these fields can be encrypted at rest.

- MessagingEndUser fields: Name, MessagingPlatformKey, ProfilePictureUrl
- ConversationContextEntry fields: CustomDetailContextKey, CustomDetailContextValue
- ConversationEntry fields: ActorName, Message, Payload, EntryPayload
- ConversationParticipant fields: ParticipantDisplayName

In standard Messaging channels with Lightning Experience, the following fields can be encrypted at rest.

- LiveChatTranscript fields: Body, SupervisorTranscriptBody
- MessagingEndUser fields: Name, MessagingPlatformKey, ProfilePictureUrl
- ConversationEntry fields: ActorName, Message

Encryption at rest isn’t supported in standard Messaging channels with Salesforce Classic.

## Compliance Certifications

To learn more about Salesforce compliance certifications, see [compliance.salesforce.com](https://compliance.salesforce.com/).

Some Messaging channels aren’t able to be certified for HIPAA compliance because their associated third-party applications or technology (SMS, WhatsApp, Apple Messages for Business, Facebook Messenger, and possibly some Partner Messaging channels) aren’t HIPAA-certified.

#### See Also

- [Store Customers’ Data Privacy Preferences](https://help.salesforce.com/s/articleView?id=platform.individuals_store_data_privacy.htm&type=5&language=en_US)
- [Customize Auto-Responses in Messaging Channels](https://help.salesforce.com/s/articleView?id=service.livemessage_create_automated_responses.htm&release=264.0.0&type=5 "Customize auto-responses for common scenarios in messaging sessions. Some auto-response options are available only in Enhanced Messaging channels and Enhanced Chat.")
- [Encrypt New Data in Standard Fields](https://developer.salesforce.com/docs/atlas.en-us.securityImplGuide.meta/securityImplGuide/security_pe_encryptable_data.htm)
- [Accessing Messaging and Voice Conversation Data](https://help.salesforce.com/s/articleView?id=service.conversation_transcript_access.htm&type=5&language=en_US)