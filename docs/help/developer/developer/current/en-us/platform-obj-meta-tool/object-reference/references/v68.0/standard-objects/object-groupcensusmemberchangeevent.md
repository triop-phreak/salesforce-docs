---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db673d91547e5b4650fd453309bb193b7f3fd46ba84392ee67bd1c30a8b08ee7
title: GroupCensusMemberChangeEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-groupcensusmemberchangeevent.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-groupcensusmemberchangeevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4bea5b7d749ead493dac62a278c4b4cfe5decbe3511bf863e646359a2b6dedc2
products:
  - Salesforce Platform
---
# GroupCensusMemberChangeEvent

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

### Address

- **Type:** address
- **Properties:** Nillable

### AnnualEligibleSalary

- **Type:** currency
- **Properties:** Nillable

### AssociationWithPrimaryMbr

- **Type:** picklist
- **Properties:** Nillable, Restricted picklist
- **Introduced:** API version 63.0

### Birthdate

- **Type:** date
- **Properties:** Nillable

### ChangeEventHeader

- **Type:** complexvalue

### City

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

### ContactId

- **Type:** reference
- **Properties:** Nillable
- **Relationship name:** ContactId
- **Relationship type:** relationship
- **Refers to:** [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html)

### Country

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

### CountryCode

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

### DependentCount

- **Type:** int
- **Properties:** Nillable

### Email

- **Type:** email
- **Properties:** Nillable

### EventAction

- **Type:** picklist
- **Properties:** Nillable, Restricted picklist
- **Introduced:** API version 68.0

### EventEffectiveDate

- **Type:** date
- **Properties:** Nillable
- **Introduced:** API version 68.0

### EventType

- **Type:** picklist
- **Properties:** Nillable, Restricted picklist
- **Introduced:** API version 68.0

### FirstName

- **Type:** string
- **Properties:** Nillable

### FullTimeEquivalent

- **Type:** double
- **Properties:** Nillable

### Gender

- **Type:** picklist
- **Properties:** Nillable

### GeocodeAccuracy

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort

### GroupCensusId

- **Type:** reference
- **Properties:** Nillable
- **Relationship name:** GroupCensusId
- **Relationship type:** relationship
- **Refers to:** GroupCensus

### GroupClassId

- **Type:** reference
- **Properties:** Nillable
- **Relationship name:** GroupClassId
- **Relationship type:** relationship
- **Refers to:** GroupClass

### IsOptOutAllPlans

- **Type:** boolean
- **Properties:** Defaulted on create
- **Default value:** false

### IsPortalUser

- **Type:** boolean
- **Properties:** Defaulted on create
- **Default value:** false

### JoinDate

- **Type:** date
- **Properties:** Nillable

### Lastname

- **Type:** string
- **Properties:** Nillable

### Latitude

- **Type:** double
- **Properties:** Filter, Nillable, Sort

### Longitude

- **Type:** double
- **Properties:** Filter, Nillable, Sort

### MemberKey

- **Type:** string
- **Properties:** Nillable

### MemberType

- **Type:** picklist
- **Properties:** Nillable

### Name

- **Type:** string
- **Properties:** Nillable
- **Description:** The name of the GroupCensusMemberChangeEvent.

### OptOutPlanTypes

- **Type:** multipicklist
- **Properties:** Nillable

### OverrideTypeConfiguration

- **Type:** picklist
- **Properties:** Nillable, Restricted picklist
- **Introduced:** API version 68.0

### PhoneNumber

- **Type:** phone
- **Properties:** Nillable

### PolicyStartDate

- **Type:** date
- **Properties:** Nillable
- **Introduced:** API version 58.0

### PostalCode

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

### PrimaryGroupCensusMemberId

- **Type:** reference
- **Properties:** Nillable
- **Relationship name:** PrimaryGroupCensusMemberId
- **Relationship type:** relationship
- **Refers to:** GroupCensusMember

### PrimaryMemberCategory

- **Type:** picklist
- **Properties:** Nillable

### PrimaryMemberSource

- **Type:** string
- **Properties:** Nillable

### RelationshipToPrimaryMember

- **Type:** picklist
- **Properties:** Nillable

### ReplayId

- **Type:** string
- **Properties:** Nillable

### SmokerStatus

- **Type:** picklist
- **Properties:** Nillable

### SourceSystemIdentifier

- **Type:** string
- **Properties:** Nillable

### State

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

### StateCode

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

### Status

- **Type:** picklist
- **Properties:** Nillable, Restricted picklist

### Street

- **Type:** textarea
- **Properties:** Filter, Group, Nillable, Sort

