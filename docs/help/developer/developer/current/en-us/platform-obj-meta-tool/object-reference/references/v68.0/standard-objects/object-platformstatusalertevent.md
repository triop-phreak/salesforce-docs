---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0e6e362811a112df1caf2aa9f62ed80958dbe6f1430d6b5431bd65b7815cbddc
title: PlatformStatusAlertEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-platformstatusalertevent.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-platformstatusalertevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d180f3b254aab5ac57d5e978f95d6e27d128f683647fb0ea3a2e7bb89e26103
products:
  - Salesforce Platform
---
# PlatformStatusAlertEvent

The documentation has moved to [PlatformStatusAlertEvent](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-platformstatusalertevent.md) in the Platform Events Developer Guide.

## Version

Introduced in API version 45.0.

## Supported Calls

`describeSObjects()`

## Fields

### ApiErrorCode

- **Type:** string
- **Properties:** Nillable

### ComponentName

- **Type:** string
- **Properties:** Nillable

### EventDate

- **Type:** datetime
- **Properties:** Nillable

### EventIdentifier

- **Type:** string
- **Properties:** Nillable

### EventUuid

- **Type:** string
- **Properties:** Nillable
- **Introduced:** API version 52.0

### ExtendedErrorCode

- **Type:** string
- **Properties:** Nillable

### RelatedEventIdentifier

- **Type:** string
- **Properties:** Nillable

### ReplayId

- **Type:** id
- **Properties:** Nillable

### RequestId

- **Type:** string
- **Properties:** Nillable

### ServiceJobId

- **Type:** string
- **Properties:** Nillable

### ServiceName

- **Type:** string
- **Properties:** Nillable

### StatusType

- **Type:** string
- **Properties:** Nillable

### SubComponentName

- **Type:** string
- **Properties:** Nillable

### Subject

- **Type:** string
- **Properties:** Nillable

### UserId

- **Type:** reference
- **Properties:** Nillable
- **Relationship name:** User
- **Relationship type:** polymorphic
- **Refers to:** [SelfServiceUser](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-selfserviceuser.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### Username

- **Type:** string
- **Properties:** Nillable

