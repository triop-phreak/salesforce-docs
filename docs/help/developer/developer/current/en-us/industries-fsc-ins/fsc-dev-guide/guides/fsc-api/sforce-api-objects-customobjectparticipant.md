---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fb53c625a996d8c7dc06dec8098acb4b6890c42774e16f875f846cc177b46a12
title: CustomObjectParticipant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-customobjectparticipant.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-customobjectparticipant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6a4df311a709b8f36bb49cd8d200fa2f7fc94e683ac0ae2cbe204fac8e1910a3
products:
  - Financial Services
---

# CustomObjectParticipant

Represents information about a participant in the context of a custom object record. This object is available in API version 55.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Fields

### Comments

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The additional information about the participant.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the record.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: ID of the user who created the record.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Relationship Type**: Lookup
- **Refers To**: Group, User

### ParticipantId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The user or group associated with this participant.

  This field is a polymorphic relationship field.

- **Relationship Name**: Participant
- **Relationship Type**: Lookup
- **Refers To**: Group, User

### ParticipantRoleId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The role associated with the participant.

  This field is a relationship field.

- **Relationship Name**: ParticipantRole
- **Relationship Type**: Lookup
- **Refers To**: ParticipantRole

### ReferenceObjectId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort
- **Description**: The parent custom object record that's related to this participant record.

  This field is a polymorphic relationship field.

- **Relationship Name**: ReferenceObject
- **Relationship Type**: Lookup
- **Refers To**: FSC12\_\_AccountAccountRelation\_\_c, FSC12\_\_Alert\_\_c, FSC12\_\_AssetsAndLiabilities\_\_c, FSC12\_\_B2CLeadCompanyNameConfig\_\_c, FSC12\_\_BillingStatement\_\_c, FSC12\_\_Card\_\_c, FSC12\_\_ChargesAndFees\_\_c, FSC12\_\_ContactContactRelation\_\_c, FSC12\_\_Education\_\_c, FSC12\_\_Employment\_\_c, FSC12\_\_FinancialAccountRole\_\_c, FSC12\_\_FinancialAccountTransaction\_\_c, FSC12\_\_FinancialAccount\_\_c, FSC12\_\_FinancialGoal\_\_c, FSC12\_\_FinancialHolding\_\_c, FSC12\_\_IdentificationDocument\_\_c, FSC12\_\_IndustriesAppConfig\_\_c, FSC12\_\_IndustriesSettings\_\_c, FSC12\_\_LifeEvent\_\_c, FSC12\_\_NextLastInteractionSettings\_\_c, FSC12\_\_PolicyPaymentMethod\_\_c, FSC12\_\_QueryOptimization\_\_c, FSC12\_\_ReciprocalRole\_\_c, FSC12\_\_Record_Rollup_Configuration\_\_c, FSC12\_\_Record_Rollup_and_Trigger_Configuration\_\_c, FSC12\_\_Revenue\_\_c, FSC12\_\_RollupByLookupConfig\_\_c, FSC12\_\_RollupByLookupFilterCriteria\_\_c, FSC12\_\_Securities\_\_c, FSC12\_\_UsePersonAccount\_\_c, FSC12\_\_WealthAppConfig\_\_c, FSC12\_\_individualExcludedFields\_\_c, vlocity_lwc27\_\_CardFrameworkConfiguration\_\_c, vlocity_lwc27\_\_DRBatchQueue\_\_c, vlocity_lwc27\_\_DRBulkData\_\_c, vlocity_lwc27\_\_DREncryption\_\_c, vlocity_lwc27\_\_DRWorker\_\_c, vlocity_lwc27\_\_Interface_DRGeneric\_\_c, vlocity_lwc27\_\_TestResult\_\_c, vlocity_lwc27\_\_TriggerSetup\_\_c, vlocity_lwc27\_\_UISettings\_\_c, vlocity_lwc27\_\_VlocityDataPack\_\_c, vlocity_lwc27\_\_VlocityDocuSignTemplate\_\_c, vlocity_lwc27\_\_VlocityErrorLogEntry\_\_c, vlocity_lwc27\_\_VlocityScheduledJob\_\_c, vlocity_lwc27\_\_VlocityTrackingEntry\_\_c

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [CustomObjectParticipantChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [CustomObjectParticipantFeed](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [CustomObjectParticipantHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [CustomObjectParticipantShare](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
