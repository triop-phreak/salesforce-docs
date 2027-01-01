---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f45bb04d06227d6acd241ca5fe61ec9670b33d47eb248e2d57c550b55212bf2e
title: How the Conversation Event Queries Work in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/conversation_reporting_how_queries_work_data_360.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.conversation_reporting_how_queries_work_data_360.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6bdab7e716edbabaecc216eed28027ca794ff4c149e13af1de5a5ceb2744fc7c
description: See how Data 360 turns conversation entries into reportable events, including how the objects join and how the query runs.
products:
  - Service Cloud
release: "264"
---
# How the Conversation Event Queries Work in Data 360

See how Data 360 turns conversation entries into reportable events, including how the objects join and how the query runs.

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
              <a name="conversation_reporting_how_queries_work_data_360__image_awc_qgf_5cc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="conversation_reporting_how_queries_work_data_360__image_awc_qgf_5cc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
              <strong>This article applies to:</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced In-App Chat and Enhanced Web Chat channels for Enterprise or Unlimited
              Edition </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/crossmark.png" alt="X icon"></span>
              <strong>This article doesn’t apply to:</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced WhatsApp, Enhanced Facebook Messenger, Enhanced SMS, Enhanced Apple Messages
              for Business, Enhanced LINE, and Bring Your Own Channel</td>

          </tr>
        </tbody>
      </table>

## How Conversation Event Reporting Works

Messages, raised and lowered flags, participants joining and leaving, routing outcomes and transfers are examples of events within a conversation that are stored as a conversation entry for Enhanced Messaging channels. To create Salesforce reports from conversation entries, transfer Enhanced Messaging data into Data 360.

Data 360 moves the data through these stages.

- Data streams bring conversation data from your org into DLOs (Data Lake Objects). A DLO is a Data 360 storage object that holds data in its original form. An SQL batch data transform runs the report query on a schedule and writes the results to an output DLO, Conversation\_Events\_\_dll. A query in the Query Editor runs only when you start it. A transform runs the same query automatically.
- A custom Data Model Object (DMO) receives the output through a data mapping. Data 360 reports are built on DMOs, not DLOs.
- A report type for the mapped DMO appears automatically in the Data Cloud report category. Report builders use it to create reports and dashboards.

Each stage depends on the stage before it. A report shows events as of the transform's last successful run, and the transform includes only data that the data streams already brought in.

## How the Objects Join

The report query starts from the conversation entry DLO and joins three objects to each entry. Together, the joins connect each event to its conversation, to the messaging session that was active when the event happened, and to the participant who performed it.

  
| From | To | Join Condition |
| --- | --- | --- |
| Conversation entry | Conversation | `Conversation_Home."ConversationIdentifier__c" = entry."conversation_identifier__c"` |
| Conversation | Messaging session | `MessagingSession_Home."ConversationId__c" = Conversation_Home."Id__c"`, and the event time falls between the session's start time and end time |
| Conversation entry | Conversation participant | `ConversationParticipant_Home."Uuid__c" = entry."conversation_participant_identifier__c"` |

In the report query, the three joins appear in this form.

```
 FROM "CONVERSATION_ENTRY_<ORG_ID>__dll" e
LEFT JOIN "Conversation_Home__dll" c
  ON c."ConversationIdentifier__c" = e."conversation_identifier__c"
LEFT JOIN "MessagingSession_Home__dll" ms
  ON  ms."ConversationId__c" = c."Id__c"
  AND e."client_timestamp__c" >= ms."StartTime__c"
  AND (ms."EndTime__c" IS NULL OR e."client_timestamp__c" <= ms."EndTime__c")
LEFT JOIN "ConversationParticipant_Home__dll" p
```

### Why the Objects Join This Way

- A conversation entry and a messaging session identify a conversation differently. A conversation entry identifies its conversation by UUID (Universally Unique Identifier). A messaging session identifies its conversation by Salesforce record ID, which starts with `0dw`. `Conversation_Home__dll` holds both IDs, so the query goes through the conversation to reach the messaging session. A direct join from an entry to a session returns no rows.
- A conversation can have more than one messaging session. The time condition matches each event to the session whose start time and end time include the event's timestamp. A session that's still open has no end time, so the condition also accepts sessions with an empty end time.
- Participant IDs are stored in two lengths. The participant ID, which starts with `0ec`, is stored in 15-character form in one object and 18-character form in the other, so the values never match. The participant UUID is identical in both objects, so the query joins participants on the UUID.
- Data Lake Object field names are case-sensitive. The query puts every field name in double quotes with its exact capitalization. Without the quotes, Data 360 doesn't find the column.

### How the Report Query Returns One Row Per Event

The report query keeps every conversation event and doesn’t duplicate any data.

- `LEFT JOIN` keeps every event. If some data is missing, such as no matching session, the event still appears, but the missing fields remain blank.
- An event can match two overlapping sessions, which creates duplicate rows.The step `ROW_NUMBER()` with rn = 1 ranks the matches, with the most recent session first, and keeps only the top one. Each event appears exactly once.
- Every output column name ends in `__c` because Data Lake Objects require this suffix.