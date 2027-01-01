---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fab47238f19abef7aa078935e413692cdbae90e38c00a6a4ba854bbbf0cba898
title: Message Content and Keyword Insight Sample Queries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_whatsapp_engagement_keyword_insight_queries.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_whatsapp_engagement_keyword_insight_queries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29efa608c8d2a1906faa7358b19db729a070eea6d2a467dcdf70693e3ecfd884
description: Use these queries to better understand the messages and keywords that your customers send through the WhatsApp channel. For example, you can identify the keywords that occur most frequently, or the keywords that most often result in transfers.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Message Content and Keyword Insight Sample Queries

Use these queries to better understand the messages and keywords that your customers send through the WhatsApp channel. For example, you can identify the keywords that occur most frequently, or the keywords that most often result in transfers.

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

## Transfer Prompt

This query groups information by the keyword or message phrase sent before transfer. Information returned includes the transfer count, keyword or message phrase, journey name, and associated channel or number. You can filter using a specified time period.

```
SELECT
    ssot__MessageText__c AS keyword
    
FROM 
    ssot__MessageEngagement__dlm
    
WHERE
    ssot__EngagementChannelActionId__c = 'ROUTE' AND
    ssot__EngagementNotesTxt__c IN ('SERVICE_CLOUD','DIGITAL_MARKETING') AND
    ssot__EngagementDateTm__c BETWEEN from_iso8601_timestamp('START_DATE') AND 
    from_iso8601_timestamp('END_DATE')
    
GROUP BY 
    ssot__MessageText__c
```

## Transfer Prompt by Frequency

This query groups information by the keyword or message phrase sent before transfer. The results appear in order of the number of times that the keyword or phrase occurred. Information returned includes the transfer count, keyword or message phrase, journey name, and associated channel or number. You can filter using a specified time period.

```
SELECT 
    ssot__MessageText__c as keyword,
    count(*) as count
    
FROM 
    ssot__MessageEngagement__dlm
    
WHERE ssot__EngagementChannelActionId__c = 'TRANSFER' AND 
    ssot__EngagementNotesTxt__c IN ('SERVICE_CLOUD', 'DIGITAL_MARKETING') AND
    ssot__EngagementDateTm__c BETWEEN from_iso8601_timestamp('START_DATE') AND 
    from_iso8601_timestamp('END_DATE')
    
GROUP BY 
    ssot__MessageText__c
```

## Transfer Prompt by Journey and Activity

This query groups information by journey or activity. Information returned includes the transfer count, keyword or message phrase, journey name, and associated channel or number. You can filter using a specified time period.

```
SELECT 
    ssot__MessageText__c as keyword,
    count(*) as count
    
FROM
    ssot__MessageEngagement__dlm
    
WHERE 
    ssot__EngagementChannelActionId__c = 'TRANSFER' AND
    ssot__EngagementNotesTxt__c IN ('SERVICE_CLOUD', 'DIGITAL_MARKETING') AND
    ssot__EngagementDateTm__c BETWEEN from_iso8601_timestamp('START_DATE') AND 
    from_iso8601_timestamp('END_DATE')
    
GROUP BY 
    ssot__MessageText__c
```

## All Transfer Prompts

This query orders the results by the number of times that the keyword or phrase has occurred. The information returned includes the keyword or message phrase, journey name, associated channel or number, and event timestamp. You can filter using a specified time period.

```
SELECT
    ssot__MessageText__c as keyword,
    ssot__EngagementDateTm__c,
    ssot__Id__c
    
FROM 
    ssot__MessageEngagement__dlm
    
WHERE 
    ssot__EngagementChannelActionId__c = 'TRANSFER' AND 
    ssot__EngagementNotesTxt__c IN ('SERVICE_CLOUD', 'DIGITAL_MARKETING') AND
    ssot__EngagementDateTm__c BETWEEN from_iso8601_timestamp('START_DATE') AND 
    from_iso8601_timestamp('END_DATE')
```

## All Opt-In, Opt-Out, and Help Requests

This query orders the results by the number of times that the keyword or phrase has occurred. The information returned includes the keyword, journey name, associated channel or number, and event timestamp. You can filter using a specified time period.

```
SELECT 
    ssot__EngagementChannelActionId__c AS eventType,
    COUNT(*) AS totalRequest
    
FROM 
    ssot__MessageEngagement__dlm
    
WHERE 
    ssot__EngagementChannelActionId__c IN ('SUBSCRIBE', 'HELP', 'UNSUBSCRIBE') AND
    ssot__EngagementDateTm__c BETWEEN from_iso8601_timestamp('START_DATE') AND 
    from_iso8601_timestamp('END_DATE')
    
GROUP BY 
    ssot__EngagementChannelActionId__c
```