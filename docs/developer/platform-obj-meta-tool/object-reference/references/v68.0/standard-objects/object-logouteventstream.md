---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 875d5c2395e7e604a4100a372f0269a0a45288f032edcc088080a03ecf55b734
title: LogoutEventStream
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-logouteventstream.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-logouteventstream.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6c203dd6aa51353b64692913d293fba86749ab9020898972d98c12c3c853a73d
products:
  - Salesforce Platform
---
# LogoutEventStream

The documentation has moved to [LogoutEventStream](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-logouteventstream.md) in the Platform Events Developer Guide.

## Version

Introduced in API version 41.0.

## Supported Calls

`describeSObjects()`

## Fields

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

### LoginKey

- **Type:** string
- **Properties:** Nillable

### ProfileId

- **Type:** reference
- **Properties:** Nillable
- **Introduced:** API version 67.0
- **Relationship name:** Profile
- **Relationship type:** relationship
- **Refers to:** [Profile](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-profile.html)

### RelatedEventIdentifier

- **Type:** string
- **Properties:** Nillable

### ReplayId

- **Type:** id
- **Properties:** Nillable

### RoleId

- **Type:** reference
- **Properties:** Nillable
- **Introduced:** API version 67.0
- **Relationship name:** Role
- **Relationship type:** relationship
- **Refers to:** [UserRole](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userrole.html)

### SessionKey

- **Type:** string
- **Properties:** Nillable

### SessionLevel

- **Type:** picklist
- **Properties:** Nillable, Restricted picklist
- **Introduced:** API version 43.0

### SourceIp

- **Type:** string
- **Properties:** Nillable
- **Introduced:** API version 43.0

### UserId

- **Type:** reference
- **Properties:** Nillable
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### Username

- **Type:** string
- **Properties:** Nillable

