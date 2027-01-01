---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3eb5cb0226cca4d8d99a19ba723cbea27c8cee70ab7b99dc9eca91d33d56317e
title: Process-Level Replication Events
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_event_replication.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_event_replication.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d025a50a9c8e593cef3c8979382b5a7ba9ce4a0c05af947ae90cdf12bf20704b
description: Process-level replication events fire when a B2C Commerce replication process reaches a terminal state. Use them to track when bulk replication jobs complete or fail.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Process-Level Replication Events

Process-level replication events fire when a B2C Commerce replication process reaches a terminal state. Use them to track when bulk replication jobs complete or fail.

**Available in:** B2C Commerce release 26.6 and later.

## Event IDs

B2C Commerce process-level replication events use these event IDs.

| Event ID | Description | When fired |
| --- | --- | --- |
| `sf.cc.replication.completed` | Replication completed successfully | When a replication process reaches `COMPLETED` state |
| `sf.cc.replication.failed` | Replication failed | When a replication process reaches `FAILED` state |

## HTTP headers

Process-level replication events use the standard headers documented in [Common HTTP Headers for B2C Commerce Events](https://help.salesforce.com/s/articleView?id=cc.b2c_event_common_headers.htm&release=264.0.0&type=5 "Every B2C Commerce event includes the same set of standard x-sf-cc-* headers, so your connector can identify and correlate events consistently regardless of the event type."), with `x-sf-cc-event-id` set to the event ID listed in the Event IDs table.

## Common payload fields

Both `sf.cc.replication.completed` and `sf.cc.replication.failed` B2C Commerce events include these fields inside the `payload` object.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `processId` | string | Yes | Unique identifier for the replication process |
| `type` | string | Yes | Type of replication process (see Process types) |
| `targetSystem` | string | Yes | Target system name, typically Development or Production |
| `state` | string | Yes | Current state of the process (see Process states) |
| `isDataReplication` | boolean | Yes | `true` for data replication, `false` for code replication |
| `success` | boolean | Yes | `true` for completed events, `false` for failed events |
| `description` | string | No | User-provided description of the replication process |
| `codeVersion` | string | No | Code version identifier for code replications |
| `replicationGroups` | array | Yes | List of replication groups included. See [Replication Group IDs](https://help.salesforce.com/s/articleView?id=cc.b2c_event_replication_groups.htm&release=264.0.0&type=5 "Replication events carry one or more B2C Commerce replication groups in their payload. Each replication group identifies a unit of data that participated in the replication. Use this page to look up what a given group ID covers."). |
| `startDate` | string | Yes | ISO-8601 timestamp of when the process started |
| `endDate` | string | Yes | ISO-8601 timestamp of when the process ended |

Failed events (`sf.cc.replication.failed`) also include `errorState`, a machine-readable error code. See [Replication Error States](https://help.salesforce.com/s/articleView?id=cc.b2c_event_replication_error_states.htm&release=264.0.0&type=5 "Failed B2C Commerce process-level replication events (sf.cc.replication.failed) include an errorState field with a machine-readable code that identifies the failure.").

## Process types

The `type` field indicates the B2C Commerce replication operation.

| Data replication value | Description |
| --- | --- |
| `ReplicationPublication` | Data transfer and immediate publishing |
| `Replication` | Data transfer only (two-stage replication) |
| `Publication` | Publishing previously transferred data |
| `Undo` | Undo a previous replication |

| Code replication value | Description |
| --- | --- |
| `CodeReplicationPublication` | Code transfer and immediate publishing |
| `CodeReplication` | Code transfer only |
| `CodePublication` | Publishing previously transferred code |
| `CodeUndo` | Undo a previous code replication |

## Process states

The `state` field indicates the B2C Commerce replication process state.

| Value | Description |
| --- | --- |
| `WAITING` | Process is created and ready to start |
| `INITIALIZING` | Process is preparing to run |
| `RUNNING` | Process is in progress |
| `FINALIZING` | Process is finalizing |
| `COMPLETED` | Process completed successfully |
| `FAILED` | Process failed |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note `CANCELED` is deprecated and shouldn't appear in new events.

## Example: successful data replication

This example shows a B2C Commerce event for a successful data replication.

```json

{
"eventType": "sf.cc.replication.completed",
"timestamp": "2026-03-11T13:31:13.755934395Z",
"tenantId": "zzzz_stg",
"payload": {
"processId": "12345",
"type": "ReplicationPublication",
"targetSystem": "Production",
"state": "COMPLETED",
"isDataReplication": true,
"success": true,
"description": "Weekly catalog update",
"replicationGroups": [
{
"id": "ORGANIZATION_CATALOG",
"type": "ORGANIZATION"
},
{
"id": "CATALOG",
"type": "REPOSITORY",
"domain": "storefront-catalog-m-en"
}
],
"startDate": "2026-03-11T13:31:03Z",
"endDate": "2026-03-11T13:31:13.727Z"
}
}
```

## Example: failed replication

This example shows a B2C Commerce event for a failed replication.

```json

{
"eventType": "sf.cc.replication.failed",
"timestamp": "2026-03-11T14:22:18.442Z",
"tenantId": "zzzz_prd",
"payload": {
"processId": "12346",
"type": "Replication",
"targetSystem": "Production",
"state": "FAILED",
"isDataReplication": true,
"success": false,
"description": "Emergency content update",
"errorState": "ErrorConnectLiveSystem",
"replicationGroups": [
{
"id": "SITE_CONTENT",
"type": "SITE"
},
{
"id": "SITE",
"type": "REPOSITORY",
"domain": "RefArch"
}
],
"startDate": "2026-03-11T14:22:15Z",
"endDate": "2026-03-11T14:22:18.442Z"
}
}
```

## Example: successful code replication

This example shows a B2C Commerce event for a successful code replication.

```json

{
"eventType": "sf.cc.replication.completed",
"timestamp": "2026-03-11T15:05:32.118Z",
"tenantId": "zzzz_prd",
"payload": {
"processId": "12347",
"type": "CodeReplicationPublication",
"targetSystem": "Development",
"state": "COMPLETED",
"isDataReplication": false,
"success": true,
"codeVersion": "version1",
"replicationGroups": [],
"startDate": "2026-03-11T15:00:00Z",
"endDate": "2026-03-11T15:05:32.118Z"
}
}
```

## Notes

These notes apply to B2C Commerce process-level replication events.

- The `description` field is optional user-provided text.
- An empty `replicationGroups` array indicates code-only replication.
- Error states are machine-readable codes, not localized text. See [Replication Error States](https://help.salesforce.com/s/articleView?id=cc.b2c_event_replication_error_states.htm&release=264.0.0&type=5 "Failed B2C Commerce process-level replication events (sf.cc.replication.failed) include an errorState field with a machine-readable code that identifies the failure.").

#### See Also

- [Replication Group IDs](https://help.salesforce.com/s/articleView?id=cc.b2c_event_replication_groups.htm&release=264.0.0&type=5 "Replication events carry one or more B2C Commerce replication groups in their payload. Each replication group identifies a unit of data that participated in the replication. Use this page to look up what a given group ID covers.")
- [Replication Error States](https://help.salesforce.com/s/articleView?id=cc.b2c_event_replication_error_states.htm&release=264.0.0&type=5 "Failed B2C Commerce process-level replication events (sf.cc.replication.failed) include an errorState field with a machine-readable code that identifies the failure.")