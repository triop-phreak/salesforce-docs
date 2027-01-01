---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a09eaf3893f2b4af80f5c25ba3ad052395de585e9e3c46171dfcabb4fa601c4b
title: Maintain Conversation Continuity with Meta Contact Book for Unified WhatsApp
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/uwa_contact_book.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.uwa_contact_book.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 78d7c44f020ea0864c54ed68e3ae29e17369c5c5a262ab13ced9abebbcb41720
description: Meta Contact Book helps maintain the association between a WhatsApp user’s BSUID and phone number. When both identifiers are available, Salesforce can more reliably match incoming messages to an existing messaging user and preserve conversation continuity.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Maintain Conversation Continuity with Meta Contact Book for Unified WhatsApp

Meta Contact Book helps maintain the association between a WhatsApp user’s BSUID and phone number. When both identifiers are available, Salesforce can more reliably match incoming messages to an existing messaging user and preserve conversation continuity.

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

## Why Use Contact Book?

Meta includes the user’s BSUID in WhatsApp message webhooks. Whether Meta also includes the user’s phone number depends on the user’s interaction history and whether the user is in your Contact Book.

If a user is in your Contact Book, Meta includes both the BSUID and phone number in webhook payloads, including after the user adopts a username. Salesforce can use the phone number to match the user to an existing MessagingEndUser record and maintain conversation history.

Without the Contact Book, Meta can stop including the phone number after the applicable 30 day interaction period. Salesforce may then receive only the BSUID. If Salesforce cannot associate that BSUID with an existing MessagingEndUser record, the user’s messages can be associated with a separate record, resulting in fragmented conversation history.

Contact Book is provided and hosted by Meta, and no Salesforce integration work is required. Meta adds a user’s phone number and BSUID to the Contact Book when your business sends a message or makes a call to the user’s phone number, or receives a message or call from that phone number. Contact Book is enabled by default. We recommend confirming that it remains enabled in WhatsApp Business Manager.

[Learn more about Contact Book in Meta’s documentation](https://developers.facebook.com/documentation/business-messaging/whatsapp/business-scoped-user-ids/#contact-book).

## How does a BSUID relate to a Username in Meta?

A user can optionally add a username that displays in place of a phone number in the customer-facing app. It's a privacy tool. On the back-end, the phone number is still associated with a BSUID as the two unique identifiers that maintain conversation continuity. If a user doesn't add a username, they'll still be associated to a BSUID. Changing a user's username won't affect the BSUID and phone number connection.

## What Features Did Salesforce Build for BSUID?

While BSUIDs and Contact Books are Meta features, Salesforce has added a new MessagingExternalUserKey field to the MessagingEndUser object to store a BSUID. The user’s phone number is still stored in the MessagingPlatformKey field on the same object. Both fields are auto-populated and stored in Salesforce after Meta shares the inputs.

[Learn more about the MessagingEndUser fields for this feature](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_messagingenduser.htm).