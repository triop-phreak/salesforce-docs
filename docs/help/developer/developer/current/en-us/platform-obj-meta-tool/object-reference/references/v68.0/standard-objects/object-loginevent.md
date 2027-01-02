---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4169e27571ce361bcb6c23c29ca123c70a34e33f85a124a4fd490883a3e0bbb3
title: LoginEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-loginevent.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-loginevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 92d3b456f10064d60ea80e1c2e9563607fd16b3afd91aed7ec4e8eeb8766ecfa
products:
  - Salesforce Platform
---
# LoginEvent

The documentation has moved to [LoginEvent](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-loginevent.md) in the Platform Events Developer Guide.

## Version

Introduced in API version 36.0.

## Supported Calls

`describeSObjects()`

## Fields

### AdditionalInfo

- **Type:** string
- **Properties:** Nillable

### ApiType

- **Type:** string
- **Properties:** Group, Nillable

### ApiVersion

- **Type:** string
- **Properties:** Group, Nillable

### Application

- **Type:** string
- **Properties:** Group, Nillable

### AuthContextClassRef

- **Type:** string
- **Properties:** Nillable
- **Introduced:** API version 67.0

### AuthMethodReference

- **Type:** string
- **Properties:** Nillable
- **Introduced:** API version 51.0

### AuthServiceId

- **Type:** id
- **Properties:** Group, Nillable

### Browser

- **Type:** string
- **Properties:** Group, Nillable

### CipherSuite

- **Type:** picklist
- **Properties:** Group, Nillable, Restricted picklist
- **Introduced:** API version 37.0

### City

- **Type:** string
- **Properties:** Group, Nillable
- **Introduced:** API version 47.0

### ClientVersion

- **Type:** string
- **Properties:** Group, Nillable

### Country

- **Type:** string
- **Properties:** Group, Nillable
- **Introduced:** API version 47.0

### CountryIso

- **Type:** string
- **Properties:** Group, Nillable
- **Introduced:** API version 46.0

### EvaluationTime

- **Type:** double
- **Properties:** Nillable
- **Introduced:** API version 42.0

### EventDate

- **Type:** datetime
- **Properties:** Filter, Sort

### EventIdentifier

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Introduced:** API version 42.0

### ForwardedForIp

- **Type:** string
- **Properties:** Nillable
- **Introduced:** API version 60.0

### HttpMethod

- **Type:** picklist
- **Properties:** Group, Nillable, Restricted picklist
- **Introduced:** API version 46.0

### LoginGeoId

- **Type:** id
- **Properties:** Group, Nillable

### LoginHistoryId

- **Type:** id
- **Properties:** Group, Nillable

### LoginKey

- **Type:** string
- **Properties:** Group, Nillable
- **Introduced:** API version 42.0

### LoginLatitude

- **Type:** double
- **Properties:** Nillable
- **Introduced:** API version 47.0

### LoginLongitude

- **Type:** double
- **Properties:** Nillable
- **Introduced:** API version 47.0

### LoginSubType

- **Type:** picklist
- **Properties:** Group, Nillable, Restricted picklist
- **Introduced:** API version 58.0

### LoginType

- **Type:** picklist
- **Properties:** Group, Nillable, Restricted picklist

### LoginUrl

- **Type:** string
- **Properties:** Nillable

### NetworkId

- **Type:** reference
- **Properties:** Group, Nillable
- **Introduced:** API version 37.0
- **Relationship name:** Network
- **Relationship type:** relationship
- **Refers to:** [Network](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-network.html)

### Platform

- **Type:** string
- **Properties:** Group, Nillable

### PolicyId

- **Type:** reference
- **Properties:** Group, Nillable
- **Introduced:** API version 42.0
- **Relationship name:** Policy
- **Relationship type:** relationship
- **Refers to:** [TransactionSecurityPolicy](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-transactionsecuritypolicy.html)

### PolicyOutcome

- **Type:** picklist
- **Properties:** Group, Nillable, Restricted picklist
- **Introduced:** API version 42.0

### PostalCode

- **Type:** string
- **Properties:** Group, Nillable
- **Introduced:** API version 47.0

### ProfileId

- **Type:** reference
- **Properties:** Group, Nillable
- **Introduced:** API version 67.0
- **Relationship name:** Profile
- **Relationship type:** relationship
- **Refers to:** [Profile](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-profile.html)

### RelatedEventIdentifier

- **Type:** string
- **Properties:** Group, Nillable
- **Introduced:** API version 42.0

### RemoteIdentifier

- **Type:** string
- **Properties:** Group, Nillable
- **Introduced:** API version 46.0

### RoleId

- **Type:** reference
- **Properties:** Group, Nillable
- **Introduced:** API version 67.0
- **Relationship name:** Role
- **Relationship type:** relationship
- **Refers to:** [UserRole](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userrole.html)

### SessionKey

- **Type:** string
- **Properties:** Group, Nillable
- **Introduced:** API version 42.0

### SessionLevel

- **Type:** picklist
- **Properties:** Group, Nillable, Restricted picklist
- **Introduced:** API version 42.0

### SourceIp

- **Type:** string
- **Properties:** Group, Nillable

### Status

- **Type:** string
- **Properties:** Group, Nillable

### Subdivision

- **Type:** string
- **Properties:** Group, Nillable
- **Introduced:** API version 47.0

### TlsProtocol

- **Type:** picklist
- **Properties:** Group, Nillable, Restricted picklist
- **Introduced:** API version 37.0

### UserId

- **Type:** reference
- **Properties:** Group, Nillable
- **Relationship name:** User
- **Relationship type:** polymorphic
- **Refers to:** [SelfServiceUser](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-selfserviceuser.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### UserType

- **Type:** picklist
- **Properties:** Group, Nillable, Restricted picklist
- **Introduced:** API version 42.0

### Username

- **Type:** string
- **Properties:** Group, Nillable

