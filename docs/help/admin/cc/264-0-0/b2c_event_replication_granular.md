---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6aa11f8184098bb33abef98e6d2e65ca4689d4adec05b527570b5c239bd1d9c8
title: Granular Replication Events
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_event_replication_granular.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_event_replication_granular.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb7f1c56d0f15c3766009f0baf20d573a8addb9614e80768a62e03a72d99843a
description: B2C Commerce fires granular replication events when the granular replication job completes, partially fails, or fully fails. Granular replication operates at the per-object level (products, price tables, content assets) rather than the bulk replication-process level, so its events report which individual object IDs succeeded and which failed.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Granular Replication Events

B2C Commerce fires granular replication events when the granular replication job completes, partially fails, or fully fails. Granular replication operates at the per-object level (products, price tables, content assets) rather than the bulk replication-process level, so its events report which individual object IDs succeeded and which failed.

**Available in:** B2C Commerce release 26.7 and later.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

## Event IDs

B2C Commerce granular replication events use these event IDs.

| Event ID | Description | When Fired |
| --- | --- | --- |
| `sf.cc.replication.granular.completed` | Granular replication completed successfully | When the granular replication job finishes with no target error and zero non-started, non-published, and non-invalidated objects |
| `sf.cc.replication.granular.failed` | Granular replication failed entirely | When the job finishes in an error state and no objects in this execution succeeded |
| `sf.cc.replication.granular.incomplete` | Granular replication completed with a mix of successes and failures | When the job finishes in an error state but at least one object in this execution succeeded |

## HTTP Headers

Granular replication events use the standard B2C Commerce platform headers documented in [Common HTTP Headers for B2C Commerce Events](https://help.salesforce.com/s/articleView?id=cc.b2c_event_common_headers.htm&release=264.0.0&type=5 "Every B2C Commerce event includes the same set of standard x-sf-cc-* headers, so your connector can identify and correlate events consistently regardless of the event type."), with `x-sf-cc-event-id` set to the granular replication event ID (for example, `sf.cc.replication.granular.completed`).

## JSON Payload Structure: Common Fields

B2C Commerce granular replication event payloads include these common fields.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `processId` | integer | Yes | Job execution ID of the granular replication run |
| `type` | string | Yes | Always the literal `GRANULAR`. Distinguishes granular replication events from process-level replication events |
| `targetSystem` | string | Yes | Target system name. Always Production |
| `state` | string | Yes | Final state of the job (see Granular process states) |
| `success` | boolean | Yes | `true` only for completed events, and `false` for failed and incomplete events |
| `startDate` | string | Yes | ISO-8601 timestamp of the job start; empty string when no job start time was recorded |
| `endDate` | string | Yes | ISO-8601 timestamp when the event was emitted |

## Event-Specific Fields

Each B2C Commerce granular replication event adds these fields.

| Event | Additional Fields |
| --- | --- |
| `sf.cc.replication.granular.completed` | `objects`: per-trackable lists of object IDs that completed successfully |
| `sf.cc.replication.granular.failed` | `errorState` (always `GRANULAR_REPLICATION_FAILURE`) and `failedObjects`: per-trackable lists of objects that failed, each with an `id` and a `status` |
| `sf.cc.replication.granular.incomplete` | `errorState` (always `GRANULAR_REPLICATION_INCOMPLETE`), `successfulObjects`, and `failedObjects` |

## Granular Process States

The `state` field indicates the final state of the B2C Commerce granular replication job.

| Value | Description |
| --- | --- |
| `COMPLETED` | All queued objects exported, imported, and invalidated cleanly |
| `FAILED` | The job ended in error and produced no successful objects |
| `INCOMPLETE` | The job ended in error but at least one object succeeded (partial result) |

## Object Buckets

The `objects`, `successfulObjects`, and `failedObjects` payload fields in B2C Commerce events share the same three-bucket structure, one bucket per trackable type.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `products` | array | Yes | Per-product entries |
| `priceTables` | array | Yes | Per-price-table entries |
| `contentAssets` | array | Yes | Per-content-asset entries |

Successful entries (in `objects` and `successfulObjects`) contain an `id` string. Failed entries (in `failedObjects`) contain an `id` string and a machine-readable `status` code.

## Failure Status Values

The `status` field on each `failedObjects` entry in a B2C Commerce event contains a machine-readable code.

| Value | Description |
| --- | --- |
| `EXPORT_ERROR` | Export from the source system failed for this object |
| `IMPORT_ERROR` | Import into the target system failed for this object |
| `NOT_FINISHED` | The object was queued or exported but never reached a finished state |
| `TARGET_ERROR` | The target system reported an error for this object after export |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note `NOT_INVALIDATED` objects don't appear in `failedObjects`. When an object imports successfully but the cache invalidation step doesn't finish, the object is still reported in the success lists (`objects` or `successfulObjects`). A non-zero job-level non-invalidated count causes the job to emit an `sf.cc.replication.granular.incomplete` event rather than a `completed` event.

## Example: Successful Granular Replication Event

This example shows a B2C Commerce event for a successful granular replication.

```json

{
"processId": 456,
"type": "GRANULAR",
"targetSystem": "Production",
"state": "COMPLETED",
"success": true,
"objects": {
"products": [
{ "id": "prod-001" }
],
"priceTables": [
{ "id": "prod-001@usd-prices" }
],
"contentAssets": []
},
"startDate": "2026-03-11T22:13:20Z",
"endDate": "2026-03-11T22:13:25Z"
}
```

## Example: Failed Granular Replication Event

This example shows a B2C Commerce event for a failed granular replication.

```json

{
"processId": 456,
"type": "GRANULAR",
"targetSystem": "Production",
"state": "FAILED",
"success": false,
"errorState": "GRANULAR_REPLICATION_FAILURE",
"failedObjects": {
"products": [
{ "id": "prod-001", "status": "TARGET_ERROR" }
],
"priceTables": [],
"contentAssets": []
},
"startDate": "2026-03-11T22:13:20Z",
"endDate": "2026-03-11T22:13:25Z"
}
```

## Example: Incomplete Granular Replication Event

This example shows a B2C Commerce event for an incomplete granular replication.

```json

{
"processId": 456,
"type": "GRANULAR",
"targetSystem": "Production",
"state": "INCOMPLETE",
"success": false,
"errorState": "GRANULAR_REPLICATION_INCOMPLETE",
"successfulObjects": {
"products": [
{ "id": "prod-001" }
],
"priceTables": [
{ "id": "prod-001@usd-prices" }
],
"contentAssets": []
},
"failedObjects": {
"products": [
{ "id": "prod-002", "status": "IMPORT_ERROR" }
],
"priceTables": [
{ "id": "prod-003@eur-prices", "status": "NOT_FINISHED" }
],
"contentAssets": []
},
"startDate": "2026-03-11T22:13:20Z",
"endDate": "2026-03-11T22:13:25Z"
}
```

## Granular Replication Implementation Notes

These notes apply to B2C Commerce granular replication events.

- `type` is the literal string `GRANULAR`. The per-object granular replication flow is distinct from the process-level `Replication`, `Publication`, and `Code*` event types.
- `processId` is the granular replication job execution ID, not a process UUID.
- `endDate` reflects when the event was emitted, not the final job end time.
- `errorState` is `GRANULAR_REPLICATION_FAILURE` for failed events and `GRANULAR_REPLICATION_INCOMPLETE` for incomplete events.
- Each object bucket (`products`, `priceTables`, `contentAssets`) is always present in the payload, even when empty.
- Failure status values are machine-readable codes, not localized text.
- Both the global replication eventing property and a per-event feature toggle control each event type (one each for the completed, failed, and incomplete events). If either is disabled, the event isn't sent.

#### See Also

- [Common HTTP Headers for B2C Commerce Events](https://help.salesforce.com/s/articleView?id=cc.b2c_event_common_headers.htm&release=264.0.0&type=5 "Every B2C Commerce event includes the same set of standard x-sf-cc-* headers, so your connector can identify and correlate events consistently regardless of the event type.")
- [Replication Error States](https://help.salesforce.com/s/articleView?id=cc.b2c_event_replication_error_states.htm&release=264.0.0&type=5 "Failed B2C Commerce process-level replication events (sf.cc.replication.failed) include an errorState field with a machine-readable code that identifies the failure.")
- [Replication Group IDs](https://help.salesforce.com/s/articleView?id=cc.b2c_event_replication_groups.htm&release=264.0.0&type=5 "Replication events carry one or more B2C Commerce replication groups in their payload. Each replication group identifies a unit of data that participated in the replication. Use this page to look up what a given group ID covers.")