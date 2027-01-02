---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 45d63d67779f5bbb64d3d9098f0d4675c348344451d32019b801d12e2932367e
title: AssetAmendErrorDtlEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-assetamenderrordtlevent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-assetamenderrordtlevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b160e56dba21ef88c472ce86befab18449dd401fd0e04ebf12c794596ef6ad3e
products:
  - Salesforce Platform
---

# AssetAmendErrorDtlEvent

Contains information about errors that occurred during the processing of an `/asset-management/assets/collection/actions/initiate-amend-quantity` request. This object is included in an `AssetAmendInitiatedEvent` message. You can’t subscribe to `AssetAmendErrorDtlEvent` directly. This object is available in API version 56.0 only.

## Supported Calls

`describeSObjects()`

## Special Access Rules

This object is available when Subscription Management is enabled.

## Event Delivery Allocation Enforced

No

## Fields

### `ErrorCode`

**Type:** string

**Properties:** Nillable

**Description:** Reference code for the type of error that occurred.

### `ErrorMessage`

**Type:** string

**Properties:** Nillable

**Description:** Information about the error that occurred during processing.

### `EventUuid`

**Type:** string

**Properties:** Nillable

**Description:** A universally unique identifier (UUID) that identifies a platform event message.

