---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a1049c5efab31a6a1a12f6589559ec1b4b1faeb3cf9803ffc4b92b5cdebd5538
title: AssetTokenEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-assettokenevent.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-assettokenevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e04fdb8852210dd9f359f8708da7a3aa68c6f17282b7eb0bb0bd468bdd078991
products:
  - Salesforce Platform
---

# AssetTokenEvent

The documentation has moved to [AssetTokenEvent](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-assettokenevent.md) in the Platform Events Developer Guide.

## Version

Introduced in API version 39.0.

## Supported Calls

`create()`, `describeSObjects()`

## Fields

### ActorTokenPayload

- **Type:** textarea
- **Properties:** Create, Nillable

### AssetId

- **Type:** reference
- **Properties:** Create, Nillable
- **Relationship name:** Asset
- **Relationship type:** relationship
- **Refers to:** [Asset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asset.html)

### AssetName

- **Type:** string
- **Properties:** Create, Nillable

### AssetSerialNumber

- **Type:** string
- **Properties:** Create, Nillable

### ConnectedAppId

- **Type:** reference
- **Properties:** Create, Nillable
- **Relationship name:** ConnectedApp
- **Relationship type:** relationship
- **Refers to:** [ConnectedApplication](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-connectedapplication.html)

### DeviceId

- **Type:** string
- **Properties:** Create, Nillable

### DeviceKey

- **Type:** textarea
- **Properties:** Create, Nillable

### EventUuid

- **Type:** string
- **Properties:** Nillable
- **Introduced:** API version 52.0

### Expiration

- **Type:** datetime
- **Properties:** Create, Nillable

### ExternalClientApplicationId

- **Type:** reference
- **Properties:** Create, Nillable
- **Introduced:** API version 61.0
- **Relationship name:** ExternalClientApplication
- **Relationship type:** relationship
- **Refers to:** [ExternalClientApplication](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-externalclientapplication.html)

### Name

- **Type:** string
- **Properties:** Create, Nillable
- **Description:** The name of the Asset Token Event.

### ReplayId

- **Type:** id
- **Properties:** Nillable

### UserId

- **Type:** reference
- **Properties:** Create, Nillable
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

