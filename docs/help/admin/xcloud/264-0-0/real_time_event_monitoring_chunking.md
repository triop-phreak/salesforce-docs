---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 19a435235bebd60b3db9a67666081f643d9cf748519d1fd8bebe1bf575cfbbc2
title: How Chunking Works with ReportEvent and ListViewEvent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/real_time_event_monitoring_chunking.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.real_time_event_monitoring_chunking.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 281b3dbf3252c64b5ac7de42b88517a3e149b464791e43d40b506b82a27537d1
description: Chunking occurs when a report or list view execution returns many records and Salesforce splits the returned data into chunks.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# How Chunking Works with ReportEvent and ListViewEvent

Chunking occurs when a report or list view execution returns many records and Salesforce splits the returned data into chunks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning
            Experience.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>
              Editions</p>
            <p style="margin-bottom:0;">Requires Salesforce Shield or Salesforce Event Monitoring add-on
              subscriptions.</p>
          </td>

        </tr>
      </tbody>
    </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_tip.png)

Tip This topic applies to ReportEvent, ReportEventStream, ListViewEvent, and ListViewEventStream. However, for readability, we refer to just ReportEvent and ListViewEvent.

When Salesforce chunks a ReportEvent or ListViewEvent (and their streaming equivalents), it breaks it into multiple events in which most field values are repeated. The exceptions are the Records, Sequence, and EventIdentifier fields. You view all the data from a chunked result by correlating these fields with the ExecutionIdentifier field, which is unique across the chunks.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_important.png)

Important When a report executes, we provide the first 1000 events with data in the Records field. Use the ReportId field to view the full report.

Let’s describe in more detail the fields of ReportEvent and ListViewEvent (and their storage equivalents) that you use to link together the chunks.

- Records—A JSON string that represents the report or list view data. If Salesforce has chunked the data into multiple events, each event’s Records field contains different data.
- Sequence—An incremental sequence number that indicates the order of multiple events that result from chunking, starting with 1. For example, if Salesforce breaks up an event into five chunks, the first chunk’s Sequence field is 1, the second is 2, and so on up to 5.
- ExecutionIdentifier—A unique identifier for a particular report or list view execution. This identifier differentiates the report or list execution from other executions. If chunking has occurred, this field value is identical across the chunks, and you can use it to link the chunks together to provide a complete data picture.
- EventIdentifier—A unique identifier for each event, including chunked events.

To view all the data chunks from a single report or list view execution, use the Sequence, Records, and ExecutionIdentifier fields in combination.

For example, let’s say a report execution returns 10K rows. Salesforce splits this data into three chunks based on the size of the records, and then creates three separate ReportEvent events. This table shows an example of the field values in the three events; the fields not shown in the table (except EventIdentifier) have identical values across the three events.

In the case of pagination, a ListView generates a new event, which is typically smaller than 250 KB. This size keeps the event data from being chunked. The SequenceNumber field will not be incremented because pagination creates a separate event for each page, and the ExecutionIdentifier field will be unique for every instance of ListView pagination.

  
| ExecutionIdentifier | Sequence | Records |
| --- | --- | --- |
| a50a4025-84f2-425d-8af9-2c780869f3b5 | 1 | {"totalSize":3000, "rows":\[{"datacells":\["005B0000001vURv",..........\]}\]} |
| a50a4025-84f2-425d-8af9-2c780869f3b5 | 2 | {"totalSize":3000, "rows":\[{"datacells":\["005B000000fewai"..........\]}\]} |
| a50a4025-84f2-425d-8af9-2c780869f3b5 | 3 | {"totalSize":4000, "rows":\[{"datacells":\["005B0000001vURv",..........\]}\]} |

This sample SOQL query returns data similar to the preceding table.

```sql
SELECT ExecutionIdentifer, Sequence, Records FROM ReportEvent
```

## How Transaction Security Works With Chunking

If a chunked event triggers a transaction security policy, Salesforce executes the policy on only the first chunk. The PolicyId, PolicyOutcome, and EvaluationTime field values are repeated in all the chunked events. These tables show different policy actions and execution outcomes and their resulting events, some of which are chunked.

This event results from a triggered policy that had a block action.

     
| ExecutionIdentifier (value shortened for readability) | Sequence | Records | PolicyId (value shortened for readability) | PolicyOutcome | EvaluationTime |
| --- | --- | --- | --- | --- | --- |
| a50a4...9-2c780869f3b5 | 0 | {"totalSize":0, "rows":\[{}\]} | 0NIxx...GA2 | Block | 30 |

These events result from a triggered policy that has a multi-factor authentication (MFA) action. The first three rows show the multi-factor authentication in process, and the last three rows show the chunked events.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Multi-factor authentication was previously called two-factor authentication. Some MFA-related values reference “TwoFa”.

     
| ExecutionIdentifier (value shortened for readability) | Sequence | Records | PolicyId (value shortened for readability) | PolicyOutcome | EvaluationTime |
| --- | --- | --- | --- | --- | --- |
| a50a4...9-2c780869f3b5 | 0 | {"totalSize":0, "rows":\[{}\]} | 0NIxx...GA2 | TwoFaInitiated | 30 |
|   |   |   |   | TwoFaInProgress |   |
|   |   |   |   | TwoFaSucceed |   |
| 43805...e-5914976709c4 | 2 | {"totalSize":3000, "rows":\[{"datacells":\["005B000000fewai"..........\]}\]} | 0NIxx...GA2 | TwoFaNoAction | 24 |
| 43805...e-5914976709c4 | 3 | {"totalSize":4000, "rows":\[{"datacells":\["005B0000001vURv",..........\]}\]} | 0NIxx...GA2 | TwoFaNoAction | 24 |
| 43805...e-5914976709c4 | 1 | {"totalSize":3000, "rows":\[{"datacells":\["005B0000001vURv",..........\]}\]} | 0NIxx...GA2 | TwoFaNoAction | 24 |

These events result from a policy that has a block action but the event didn't meet the condition criteria. As a result, the PolicyOutcome field is NoAction.

     
| ExecutionIdentifier (value shortened for readability) | Sequence | Records | PolicyId (value shortened for readability) | PolicyOutcome | EvaluationTime |
| --- | --- | --- | --- | --- | --- |
| a50a4...9-2c780869f3b5 | 1 | {"totalSize":3000, "rows":\[{"datacells":\["005B0000001vURv",..........\]}\]} | 0NIxx...GA2 | NoAction | 24 |
| a50a4...9-2c780869f3b5 | 2 | {"totalSize":3000, "rows":\[{"datacells":\["005B000000fewai"..........\]}\]} | 0NIxx...GA2 | NoAction | 24 |
| a50a4...9-2c780869f3b5 | 3 | {"totalSize":4000, "rows":\[{"datacells":\["005B0000001vURv",..........\]}\]} | 0NIxx...GA2 | NoAction | 24 |

These events result from a policy that has a multi-factor authentication action but the policy wasn’t triggered and so the action didn’t occur. The policy didn’t trigger because the user already had a high assurance session level.

     
| ExecutionIdentifier (value shortened for readability) | Sequence | Records | PolicyId (value shortened for readability) | PolicyOutcome | EvaluationTime |
| --- | --- | --- | --- | --- | --- |
| a50a4...9-2c780869f3b5 | 1 | {"totalSize":3000, "rows":\[{"datacells":\["005B0000001vURv",..........\]}\]} | 0NIxx...GA2 | TwoFaNoAction | 24 |
| a50a4...9-2c780869f3b5 | 2 | {"totalSize":3000, "rows":\[{"datacells":\["005B000000fewai"..........\]}\]} | 0NIxx...GA2 | TwoFaNoAction | 24 |
| a50a4...9-2c780869f3b5 | 3 | {"totalSize":4000, "rows":\[{"datacells":\["005B0000001vURv",..........\]}\]} | 0NIxx...GA2 | TwoFaNoAction | 24 |