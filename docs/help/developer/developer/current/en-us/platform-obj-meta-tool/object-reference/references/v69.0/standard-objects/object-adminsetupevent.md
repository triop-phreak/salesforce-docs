---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7ec65a020b67f389f9025aef40e072cc305da535e547d151ad194b13e2d77ccb
title: AdminSetupEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-adminsetupevent.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-adminsetupevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b93cec6104c501c447953b220e96821388b7dc5fe49eab9848a142605183f1a9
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

