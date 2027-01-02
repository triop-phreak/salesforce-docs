---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fb6de42874ead1903ecd3f58b71b4e9c83ec1b91f8eaab66547fff742faca8e5
title: VideoCallAssetReadyEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-videocallassetreadyevent.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-videocallassetreadyevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 56a653ca1fe9724fe61e8e88cfee4c2c2afe6964b8a40dfa7c7f45ecfe4b2c92
products:
  - Salesforce Platform
---
# VideoCallAssetReadyEvent

Represents a platform event that is triggered when a video call asset, such as a recording or transcript, is ready. The event includes the file location, file type, and the identifiers for the associated video call.

## Version

Introduced in API version 68.0.

## Supported Calls

`create()`, `describeSObjects()`

## Special Access Rules
- This object is available only when Momentum is enabled for the org.

## Fields

### EventUuid

- **Type:** string
- **Properties:** Nillable
- **Description:** Universally unique identifier assigned to this platform event occurrence.

### FileDirectory

- **Type:** string
- **Properties:** Create
- **Description:** Required. The directory path where the video call asset file is stored.

### FileName

- **Type:** string
- **Properties:** Create
- **Description:** Required. Name of the asset file generated for the video call.

### FileType

- **Type:** picklist
- **Properties:** Create, Restricted picklist
- **Description:** Required. Categorizes the format or content type of the video call asset file.

### ReplayId

- **Type:** id
- **Properties:** Nillable
- **Description:** Identifier used to retrieve this platform event from the event bus replay stream.

### VideoCallKey

- **Type:** string
- **Properties:** Create
- **Description:** Required. Unique key identifying the video call associated with the ready asset.

### VideoCallMetadata

- **Type:** textarea
- **Properties:** Create, Nillable
- **Description:** Supplementary metadata associated with the video call, stored as free-form text.

### VideoCallVendorKey

- **Type:** string
- **Properties:** Create, Nillable
- **Description:** Identifier assigned by the third-party video vendor for the associated video call.

