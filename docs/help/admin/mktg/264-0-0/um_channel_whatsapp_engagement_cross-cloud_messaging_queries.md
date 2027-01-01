---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7694edc5e642660542a345f7cd0275676e735bb4fb9c1697afd5c87601c7a237
title: Cross-Cloud Conversation and Messaging Sample Queries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_whatsapp_engagement_cross-cloud_messaging_queries.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_whatsapp_engagement_cross-cloud_messaging_queries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3bea5c255594f6c9f339aabe59bf0d95465bd6125be658d1643d90915c1a97a3
description: Use these sample queries to identify situations in which a conversation or message was transferred from one cloud to another.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Cross-Cloud Conversation and Messaging Sample Queries

Use these sample queries to identify situations in which a conversation or message was transferred from one cloud to another.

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

## Inbound Conversation Trigger Results

This query groups information by the associated number or channel. Information returned includes the number of bot user messaging sessions, number of user messaging sessions, and total number of transferred messaging sessions. You can filter using a specified time period.

```
SELECT
    COUNT(*)

FROM 
    ssot__MessageEngagement__dlm
    
WHERE 
    ssot__EngagementChannelActionId__c = 'INBOUND_MO' AND
    ssot__EngagementNotesTxt__c IN ('SERVICE_CLOUD', 'DIGITAL_MARKETING') AND
    ssot__EngagementDateTm__c BETWEEN from_iso8601_timestamp('START_DATE') AND 
    from_iso8601_timestamp('END_DATE')
```

## Inbound Conversation History

Information returned includes a specified phrase, cross-cloud list of previous messages in the session, journey, associated number or channel, and event timestamp. You can filter using a specified time period.

```
SELECT
    COUNT(*)
    
FROM 
    ssot__MessageEngagement__dlm
    
WHERE ssot__EngagementChannelActionId__c = 'INBOUND_MO' AND
    ssot__MessageText__c = 'HELP' AND
    ssot__EngagementDateTm__c BETWEEN from_iso8601_timestamp('START_DATE') AND 
    from_iso8601_timestamp('END_DATE')
```

## Message Interaction Statistics

This query groups results by cloud. You can also group results by channel or source. Information returned includes the number of sent messages, number of delivered messages, number of read messages, and associated number or channel. You can filter using a specified time period.

```
SELECT 
    ssot__WorkflowId__c,
    COUNT(*)
    
FROM
    ssot__MessageEngagement__dlm
    
WHERE 
    ssot__EngagementChannelActionId__c = 'DR' AND
    ssot__MessageRecipientSendStatus__c = 'DELIVERED' AND
    ssot__EngagementDateTm__c BETWEEN from_iso8601_timestamp('START_DATE') AND 
    from_iso8601_timestamp('END_DATE')
    
GROUP BY 
    ssot__WorkflowId__c
```

## New Conversation Messages versus Session Messages

This query groups results by WhatsApp template type and by cloud. Information returned includes the total number of sent messages, number of delivered messages, number of read messages, and associated number or channel. You can filter using a specified time period.

```
SELECT 
    COUNT(*)
    
FROM 
    ssot__MessageEngagement__dlm
    
WHERE 
    ssot__EngagementChannelActionId__c = 'INBOUND_MO' AND 
    ssot__EngagementNotesTxt__c IN ('SERVICE_CLOUD', 'DIGITAL_MARKETING') AND 
    ssot__EngagementDateTm__c BETWEEN from_iso8601_timestamp('START_DATE') AND 
    from_iso8601_timestamp('END_DATE')
```