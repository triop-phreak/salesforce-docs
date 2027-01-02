---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d9e56c1ae7fbdd1aaab2ff158362b84a87eaca4f098a8ba17f9a36fe1f5108ac
title: GroupCensusChangeEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-groupcensuschangeevent.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-groupcensuschangeevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d577d4fe1ffded511032fa3f17beced63baf8efdbfc6931f6933ebfdc5a782c
products:
  - Salesforce Platform
---
# GroupCensusChangeEvent

## Version

Introduced in API version 62.0.

## Supported Calls

`describeSObjects()`, `retrieve()`

## Fields

### AccountId

- **Type:** reference
- **Properties:** Nillable
- **Relationship name:** AccountId
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### ChangeEventHeader

- **Type:** complexvalue

### ContractId

- **Type:** reference
- **Properties:** Nillable
- **Introduced:** API version 64.0
- **Relationship name:** ContractId
- **Relationship type:** relationship
- **Refers to:** [Contract](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contract.html)

### EffectiveDate

- **Type:** date
- **Properties:** Nillable
- **Introduced:** API version 64.0

### EffectiveEndDate

- **Type:** datetime
- **Properties:** Nillable

### EffectiveStartDate

- **Type:** datetime
- **Properties:** Nillable

### ExpirationDate

- **Type:** date
- **Properties:** Nillable
- **Introduced:** API version 64.0

### ExternalIdentifier

- **Type:** string
- **Properties:** Nillable

### FullTimeMemberCount

- **Type:** int
- **Properties:** Nillable

### LeadId

- **Type:** reference
- **Properties:** Nillable
- **Relationship name:** LeadId
- **Relationship type:** relationship
- **Refers to:** [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html)

### MbrWithMoreThan1ChldCount

- **Type:** int
- **Properties:** Nillable

### MbrWithMoreThan2ChldCount

- **Type:** int
- **Properties:** Nillable

### MbrWithoutDependentCount

- **Type:** int
- **Properties:** Nillable

### MemberOptOutCount

- **Type:** int
- **Properties:** Nillable

### MemberWithDependentCount

- **Type:** int
- **Properties:** Nillable

### MemberWithOneChildCount

- **Type:** int
- **Properties:** Nillable

### MemberWithSpouseCount

- **Type:** int
- **Properties:** Nillable

### Name

- **Type:** string
- **Properties:** Nillable
- **Description:** The name of the GroupCensusChangeEvent.

### PartTimeMemberCount

- **Type:** int
- **Properties:** Nillable

### ReplayId

- **Type:** string
- **Properties:** Nillable

### SourceSystemName

- **Type:** string
- **Properties:** Nillable

### SourceSystemType

- **Type:** picklist
- **Properties:** Nillable, Restricted picklist

### Status

- **Type:** picklist
- **Properties:** Nillable, Restricted picklist

### TotalDependents

- **Type:** int
- **Properties:** Nillable

### TotalMemberPlusDependent

- **Type:** int
- **Properties:** Nillable

### TotalMembers

- **Type:** int
- **Properties:** Nillable

### Type

- **Type:** picklist
- **Properties:** Nillable, Restricted picklist

### UsageType

- **Type:** picklist
- **Properties:** Defaulted on create, Nillable, Restricted picklist

