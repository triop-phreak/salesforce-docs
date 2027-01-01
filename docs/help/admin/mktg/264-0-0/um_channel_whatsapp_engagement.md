---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65606dde2b31526794f28b683efa2853e501b912830160f8c62c107a0fed13a2
title: Unified WhatsApp Engagement Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_whatsapp_engagement.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_whatsapp_engagement.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1410561825a7a7894ce7d919b472e53e18ef7baaf3df4cf6698f696b4f2c7aab
description: Use Journey Builder to transfer a WhatsApp conversation with a customer from a marketing interaction to a service bot to give the customer additional assistance.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Unified WhatsApp Engagement Data

Use Journey Builder to transfer a WhatsApp conversation with a customer from a marketing interaction to a service bot to give the customer additional assistance.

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

For example, a customer wants more information on when they can redeem an offer or request additional product information. You can use SQL queries in your development environment or Analytics Studio to retrieve information on how and when those transfers take place. These queries use information contained in data model objects (DMO) stored in Data 360. Enter timestamp values in ISO 8601 format, such as 2024-04-01T23:01:01Z.

These fields are available for queries.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44693e109">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44693e112">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44693e115">Values</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d44693e109 ">ssot__EngagementDateTm__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d44693e112 ">The date and time when the event occurred.</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d44693e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d44693e109 ">ssot__EngagementChannelActionId__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d44693e112 ">The type of engagement event that occurred.</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d44693e115 ">SENT, NOT_SENT, DELIVERED, READ</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d44693e109 ">ssot__Id__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d44693e112 ">A unique identifier for the event.</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d44693e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d44693e109 ">Source</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d44693e112 ">A static value that indicates that the message was sent using Unified
              Messaging.</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d44693e115 ">e360-engagement</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d44693e109 ">ssot__EngagementNotesTxt__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d44693e112 ">The name of the application that invoked the Unified Messaging APIs.</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d44693e115 ">
              <ul>
                <li>DIGITAL_MARKETING</li>

                <li>MARKETING_CLOUD_ENGAGEMENT</li>

                <li>EINSTEIN1_MARKETING</li>

                <li>OTHERS</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d44693e109 ">ssot__MessagingErrorCode__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d44693e112 ">The numeric code associated with an error message.</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d44693e115 ">Error code is a combination of numbers with either a WA (<a href="https://developers.facebook.com/documentation/business-messaging/whatsapp/support/error-codes" target="_blank"><u>WhatsApp</u></a>) or SF (Salesforce)
              prefix.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d44693e109 ">ssot__ErrorMessageText__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d44693e112 ">An explanation for why an Individual associated with a Unified Individual
              wasn’t contacted.</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d44693e115 ">
              <p>Example of a Salesforce error: The message wasn't sent because a contact
                record wasn't found.</p>
              <p style="margin-bottom:0;">Example of a WhatsApp error: Message Template Limit
                Exceeded</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d44693e109 ">ssot__BulkMessageId__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d44693e112 ">An ID that references the Send Object record.</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d44693e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d44693e109 ">ssot__RecipientMessageId__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d44693e112 ">A unique instance of the originating send to a recipient.</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d44693e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d44693e109 ">ssot__EngagementChannelTypeId__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d44693e112 ">The channel type.</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d44693e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d44693e109 ">ssot__MessageRecipientSendStatus__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d44693e112 ">The status of the sent message.</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d44693e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d44693e109 ">ssot__MessageText__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d44693e112 ">The content that’s sent to the WhatsApp API. For templates, this field includes
              the template ID and variables.</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d44693e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d44693e109 ">ssot__IndividualId__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d44693e112 ">The unique individual ID of the recipient.</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d44693e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d44693e109 ">ssot__SendTimePhoneNumber__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d44693e112 ">The phone number that the message was sent to or received from.</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d44693e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d44693e109 ">ssot__SendClassificationId__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d44693e112 ">The purpose of the message.</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d44693e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d44693e109 ">ssot__EngagementActionReasonText__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d44693e112 ">The error message from the messaging service.</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d44693e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d44693e109 ">ssot__SenderCode__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d44693e112 ">The phone number that was used to send the message.</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d44693e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d44693e109 ">ssot__SenderDisplayName__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d44693e112 ">The WhatsApp phone display name.</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d44693e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d44693e109 ">ssot__ExternalSourceId__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d44693e112 ">The unique message identifier of a sent or received message. This value is
              returned by the WhatsApp API.</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d44693e115 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-unified_messaging-264-0-0-production-enus/b99c6e61-18ca-4a1a-bfc5-4998557cc782/images/icon_note.png)

Note

Due to Meta’s rules and regulations, some messages that you send might not be delivered to your customers. For example, a message isn’t delivered if the customer blocked your phone number, hasn’t been online for 30 days, or is in a restricted or sanctioned country. In certain situations, Meta doesn’t disclose the reason for non-delivery due to privacy and policy reasons. For more information and potential workarounds, see [WhatsApp Cloud API Support](https://developers.facebook.com/docs/whatsapp/cloud-api/support/#message-not-delivered).

- **[Agent or Bot Transfer Report Sample Queries](https://help.salesforce.com/s/articleView?id=mktg.um_channel_whatsapp_engagement_transfer_queries.htm&release=264.0.0&type=5)**  
    Use these sample queries to monitor WhatsApp engagement by tracking how many conversations were sent to agents or bots for resolution.
- **[Message Content and Keyword Insight Sample Queries](https://help.salesforce.com/s/articleView?id=mktg.um_channel_whatsapp_engagement_keyword_insight_queries.htm&release=264.0.0&type=5)**  
    Use these queries to better understand the messages and keywords that your customers send through the WhatsApp channel. For example, you can identify the keywords that occur most frequently, or the keywords that most often result in transfers.
- **[Cross-Cloud Conversation and Messaging Sample Queries](https://help.salesforce.com/s/articleView?id=mktg.um_channel_whatsapp_engagement_cross-cloud_messaging_queries.htm&release=264.0.0&type=5)**  
    Use these sample queries to identify situations in which a conversation or message was transferred from one cloud to another.