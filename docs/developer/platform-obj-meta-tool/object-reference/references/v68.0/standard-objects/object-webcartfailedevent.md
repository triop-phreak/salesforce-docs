---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0cfa41120b8d94cc5e7f660670153fdcb485319dc172a97bf78e376d41e19546
title: WebCartFailedEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-webcartfailedevent.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-webcartfailedevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8b15050408b3108c2985f0d7ff702d3d3e7efffddfcf842459504a824e4f49ee
products:
  - Salesforce Platform
---
# WebCartFailedEvent

## Version

Introduced in API version 67.0.

## Supported Calls

`describeSObjects()`

## Fields

### EventUuid

- **Type:** string
- **Properties:** Nillable
- **Introduced:** API version 52.0

### FailureReason

- **Type:** textarea
- **Properties:** Nillable

### FailureSubStatus

- **Type:** picklist
- **Properties:** Nillable

### ReplayId

- **Type:** id
- **Properties:** Nillable

### UserLocale

- **Type:** string
- **Properties:** Nillable

### WebCartId

- **Type:** reference
- **Relationship name:** WebCart
- **Relationship type:** relationship
- **Refers to:** [WebCart](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-webcart.html)

