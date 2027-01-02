---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5c34a798ee99faa63c000fcc69a70f2eaeb5b9d90c7234c813957842c487a48b
title: AssetRenewErrorDtlEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-assetrenewerrordtlevent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-assetrenewerrordtlevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4a21a8dd80ea981c464f10b24ff9572b5a93145dfd36058c5bcf029804750592
products:
  - Salesforce Platform
---

# AssetRenewErrorDtlEvent

Contains information about errors that occurred during the processing of an `/asset-management/assets/collection/actions/initiate-renew` request. This object is included in an `AssetRenewInitiatedEvent` message. You can't subscribe to `AssetRenewErrorDtlEvent` directly. This object is available in API versions 55.0 and 56.0 only.

## Supported Calls

`describeSObjects()`

## Special Access Rules

This object is available when Subscription Management is enabled.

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

