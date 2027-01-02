---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 168de782f3ffaea5faf5632ea77d8feedc6a8f7ebd157006762c6dec9afab0f2
title: MngEventPtcpSpclzSvc
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-mngeventptcpspclzsvc.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-mngeventptcpspclzsvc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a78306e317f75a99b83511277acaa956737abab07dce9aa0765b830e4dcd9aa9
products:
  - Life Sciences
---

# MngEventPtcpSpclzSvc

Represents the specialized service provided by a participant for a managed event, such as speaker service, moderation of the speaker service, or preparing the subject material for a speaker service. This object is available in API version 69.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActualQuantity

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The actual quantity of units provided as service.

### AgreedRate

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The agreed-upon price rate per unit of service.

### Comments

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The comments or notes related to the service.

### ConfirmationDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The date and time when the expert's service was confirmed.

### ConfirmedById

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of the user who confirmed the expert's service.

  This field is a relationship field.

- **Relationship Name**: ConfirmedBy
- **Refers To**: User

### EventMgmtFairMarketValueId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The fair market value of the specialized service offered by the expert.

  This field is a relationship field.

- **Relationship Name**: EventMgmtFairMarketValue
- **Refers To**: EventMgmtFairMarketValue

### EventMgmtSvcSpclznId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The specialized service offered by the managed event participant (expert).

  This field is a relationship field.

- **Relationship Name**: EventMgmtSvcSpclzn
- **Refers To**: EventMgmtServiceSpecialization

### FairMktValueGuidShrDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The date on which the fair market value guidance was shared.

### MngEventParticipantId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of the managed event participant who provides the specialized service.

  This field is a relationship field.

- **Relationship Name**: MngEventParticipant
- **Refers To**: MngEventParticipant

### MngEventSessionParticipantId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of the session participant when the participant provides the service for a specific session rather than an entire event.

  This field is a relationship field.

- **Relationship Name**: MngEventSessionParticipant
- **Refers To**: ManagedEventSessionParticipant

### PlannedQuantity

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The proposed quantity of units to be provided as service.

### PlannedServiceDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The planned date of service.

### RateType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The type of rate for the service.
- **Possible values**:

  - `Flat Rate`
  - `Per Unit Rate`

### RateUnit

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The unit of service for which the rate is shared.
- **Possible values**:

  - `Session`
  - `Event`
  - `Hour`
  - `Day`
  - `Week`
  - `Month`

### SpecializationTierTypeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The tier of the service specialization.

  This field is a relationship field.

- **Relationship Name**: SpecializationTierType
- **Refers To**: SpecializationTierType

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The status of the service offered by the expert.
- **Possible values**:

  - `Planned`
  - `Confirmed`
  - `Partially Delivered`
  - `Not Delivered`
  - `Canceled`
