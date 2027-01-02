---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2e436bdbf86fc789b63f317b5775b22e556d738e651d9657506fcae87e971a61
title: AdminSetupEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-adminsetupevent.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-adminsetupevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0d24f572b2b05cad5329dd4f3ee6c4b2e7ed4c3e86ec1f4dc30848dbc0861bf9
products:
  - Salesforce Platform
---
# AdminSetupEvent

## Version

Introduced in API version 46.0.

## Supported Calls

`describeSObjects()`

## Fields

### EvaluationTime

- **Type:** double
- **Properties:** Nillable
- **Introduced:** API version 41.0

### EventDate

- **Type:** datetime
- **Properties:** Filter, Sort

### EventIdentifier

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Introduced:** API version 41.0

### LoginKey

- **Type:** string
- **Properties:** Group, Nillable
- **Introduced:** API version 41.0

### Operation

- **Type:** string
- **Properties:** Nillable

### PolicyId

- **Type:** reference
- **Properties:** Group, Nillable
- **Introduced:** API version 41.0
- **Relationship name:** Policy
- **Relationship type:** relationship
- **Refers to:** [TransactionSecurityPolicy](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-transactionsecuritypolicy.html)

### PolicyOutcome

- **Type:** picklist
- **Properties:** Group, Nillable, Restricted picklist
- **Introduced:** API version 41.0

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
- **Introduced:** API version 41.0

### Resource

- **Type:** string
- **Properties:** Nillable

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
- **Introduced:** API version 41.0

### SessionLevel

- **Type:** picklist
- **Properties:** Group, Nillable, Restricted picklist
- **Introduced:** API version 41.0

### SourceIp

- **Type:** string
- **Properties:** Group, Nillable

### UserId

- **Type:** reference
- **Properties:** Group, Nillable
- **Relationship name:** User
- **Relationship type:** polymorphic
- **Refers to:** [SelfServiceUser](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-selfserviceuser.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### Username

- **Type:** string
- **Properties:** Group, Nillable

