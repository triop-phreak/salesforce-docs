---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3e42d09d09530d67ffdd1aaca5d9630f5cfd4ba0358726890be017fa4b79c66c
title: AssetCancelErrorDtlEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-assetcancelerrordtlevent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-assetcancelerrordtlevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 378b00b0d5149e7d48c0a40d77c1235aed9f7091de1cf72e9852114e6e0da626
products:
  - Salesforce Platform
---

# AssetCancelErrorDtlEvent

Contains information about errors that occurred during the processing of an `/asset-management/assets/collection/actions/initiate-cancellation` request. This object is included in an `AssetCancelInitiatedEvent` message. You can't subscribe to `AssetCancelErrorDtlEvent` directly. This object is available in API versions 55.0 and 56.0 only.

## Supported Calls

`describeSObjects()`

## Special Access Rules

This object is available if Subscription Management is installed in your org.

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

