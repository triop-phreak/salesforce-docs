---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 520d9506bb490fdae95d9edc849c14bcd6f96d26f658029713c79b8cf7354213
title: MngEventChangeEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-mngeventchangeevent.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-mngeventchangeevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c28d71490691e1becf3cabdebf8f6e328c53510779255e1f94aed26f9eca786d
products:
  - Salesforce Platform
---
# MngEventChangeEvent

## Version

Introduced in API version 63.0.

## Supported Calls

`describeSObjects()`, `retrieve()`

## Fields

### AccountId

- **Type:** reference
- **Properties:** Nillable
- **Relationship name:** AccountId
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### AddressId

- **Type:** reference
- **Properties:** Nillable
- **Relationship name:** AddressId
- **Relationship type:** relationship
- **Refers to:** [Address](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-address.html)

### CampaignId

- **Type:** reference
- **Properties:** Nillable
- **Relationship name:** CampaignId
- **Relationship type:** relationship
- **Refers to:** [Campaign](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaign.html)

### Capacity

- **Type:** int
- **Properties:** Nillable
- **Introduced:** API version 68.0

### CapacityEnforcementType

- **Type:** picklist
- **Properties:** Nillable, Restricted picklist
- **Introduced:** API version 68.0

### CapacityStatus

- **Type:** string
- **Properties:** Nillable
- **Introduced:** API version 68.0

### ChangeEventHeader

- **Type:** complexvalue

### CheckinEndDateTime

- **Type:** datetime
- **Properties:** Nillable

### CheckinStartDateTime

- **Type:** datetime
- **Properties:** Nillable

### ComplianceAgreementStatus

- **Type:** picklist
- **Properties:** Nillable, Restricted picklist

### ComplianceStatements

- **Type:** textarea
- **Properties:** Nillable

### ContactPointAddressId

- **Type:** reference
- **Properties:** Nillable
- **Relationship name:** ContactPointAddressId
- **Relationship type:** relationship
- **Refers to:** [ContactPointAddress](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contactpointaddress.html)

### CurrentRegistrationCount

- **Type:** int
- **Properties:** Nillable
- **Introduced:** API version 68.0

### CurrentUserEventRole

- **Type:** string
- **Properties:** Nillable

### CurrentWaitlistCount

- **Type:** int
- **Properties:** Nillable
- **Introduced:** API version 68.0

### DefaultInvitationQuota

- **Type:** double
- **Properties:** Nillable

### Description

- **Type:** textarea
- **Properties:** Nillable

### EndDateTime

- **Type:** datetime
- **Properties:** Nillable

### EstimatedBudget

- **Type:** currency
- **Properties:** Nillable

### EstimatedParticipantCount

- **Type:** int
- **Properties:** Nillable

### EventImageUrl

- **Type:** url
- **Properties:** Nillable
- **Introduced:** API version 68.0

### EventLocationAddressId

- **Type:** reference
- **Properties:** Nillable
- **Relationship name:** EventLocationAddressId
- **Relationship type:** polymorphic
- **Refers to:** [Address](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-address.html), [ContactPointAddress](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contactpointaddress.html)

### EventLocationId

- **Type:** reference
- **Properties:** Nillable
- **Relationship name:** EventLocationId
- **Relationship type:** polymorphic
- **Refers to:** [Location](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-location.html), [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### EventMgmtStatusId

- **Type:** reference
- **Properties:** Nillable
- **Introduced:** API version 68.0
- **Relationship name:** EventMgmtStatusId
- **Relationship type:** relationship
- **Refers to:** EventMgmtStatus

### EventPlanId

- **Type:** reference
- **Properties:** Nillable
- **Relationship name:** EventPlanId
- **Relationship type:** relationship
- **Refers to:** EventPlan

### EventStructure

- **Type:** picklist
- **Properties:** Nillable, Restricted picklist

### HardRegistrationLimit

- **Type:** int
- **Properties:** Nillable
- **Introduced:** API version 68.0

### IsAutoWaitlistProcEnabled

- **Type:** boolean
- **Properties:** Defaulted on create
- **Introduced:** API version 68.0
- **Default value:** false

### IsSatelliteRegistrationOpen

- **Type:** boolean
- **Properties:** Defaulted on create
- **Default value:** false

### LandingPageTemplateName

- **Type:** string
- **Properties:** Nillable
- **Introduced:** API version 68.0

### LocationId

- **Type:** reference
- **Properties:** Nillable
- **Relationship name:** LocationId
- **Relationship type:** relationship
- **Refers to:** [Location](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-location.html)

### LocationType

- **Type:** picklist
- **Properties:** Nillable, Restricted picklist

### MaximumAllowedSatellites

- **Type:** double
- **Properties:** Nillable

### MngEventDefinitionId

- **Type:** reference
- **Properties:** Nillable
- **Introduced:** API version 68.0
- **Relationship name:** MngEventDefinitionId
- **Relationship type:** relationship
- **Refers to:** MngEventDefinition

### MngEventTypeId

- **Type:** reference
- **Properties:** Nillable
- **Relationship name:** MngEventTypeId
- **Relationship type:** relationship
- **Refers to:** MngEventType

### Mode

- **Type:** picklist
- **Properties:** Nillable, Restricted picklist

### Name

- **Type:** string
- **Properties:** Nillable
- **Description:** The name of the MngEventChangeEvent.

### OnlineAccessCode

- **Type:** string
- **Properties:** Nillable

### OnlineIdentifier

- **Type:** string
- **Properties:** Nillable

### OnlineUrl

- **Type:** url
- **Properties:** Nillable

### ParentId

- **Type:** reference
- **Properties:** Nillable
- **Relationship name:** ParentId
- **Relationship type:** relationship
- **Refers to:** MngEvent

### PrimaryOwnerId

- **Type:** reference
- **Properties:** Nillable
- **Relationship name:** PrimaryOwnerId
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### RegistrationEndDateTime

- **Type:** datetime
- **Properties:** Nillable
- **Introduced:** API version 68.0

### RegistrationStartDateTime

- **Type:** datetime
- **Properties:** Nillable
- **Introduced:** API version 68.0

### ReplayId

- **Type:** string
- **Properties:** Nillable

### RgstrPtcpDefaultRoleTypeMapId

- **Type:** reference
- **Properties:** Nillable
- **Introduced:** API version 68.0
- **Relationship name:** RgstrPtcpDefaultRoleTypeMapId
- **Relationship type:** relationship
- **Refers to:** EventMgmtPtcpTypeRoleMap

### SatelliteCount

- **Type:** double
- **Properties:** Nillable

### SatelliteDiscrepancyReason

- **Type:** picklist
- **Properties:** Nillable, Restricted picklist

### SourceSystem

- **Type:** string
- **Properties:** Nillable

### SourceSystemIdentifier

- **Type:** string
- **Properties:** Nillable

### StartDateTime

- **Type:** datetime
- **Properties:** Nillable

### Status

- **Type:** picklist
- **Properties:** Nillable

### StatusUsedInBudgetCalculation

- **Type:** string
- **Properties:** Nillable

### TimeZone

- **Type:** picklist
- **Properties:** Nillable, Restricted picklist
- **Introduced:** API version 68.0

### TotalActualExpenseAmount

- **Type:** currency
- **Properties:** Nillable

### TotalBudgetAmount

- **Type:** currency
- **Properties:** Nillable

### TotalEstimatedExpenseAmount

- **Type:** currency
- **Properties:** Nillable

### Url

- **Type:** string
- **Properties:** Nillable

### WaitlistProcessingEndDateTime

- **Type:** datetime
- **Properties:** Nillable
- **Introduced:** API version 68.0

