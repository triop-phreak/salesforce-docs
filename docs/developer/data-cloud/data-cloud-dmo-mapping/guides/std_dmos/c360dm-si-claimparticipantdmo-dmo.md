---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: df72c92dad28603084c7e304f7e02205a68e00dd68e797752c934bc1b7c6ba74
title: Claim Participant DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-claimparticipantdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-claimparticipantdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3f28b17977364ed30f8a502fc5e62556d38a66195b944eecdee827f8b1060ffc
products:
  - Data 360
---
# Claim Participant DMO

## Object Properties

**Object API Name:** `ssot__ClaimParticipant__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ParticipantId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **ParticipantId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **ParticipantId** has a FOREIGNKEY relationship with the [Healthcare Provider DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareproviderdmo-dmo.md) `Id` field.
- **ParticipantQualificationCodeId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **ClaimId** has a FOREIGNKEY relationship with the [Claim DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-claimdmo-dmo.md) `Id` field.
- **ClaimParticipantRoleId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **InsurancePolicyParticipantId** has a FOREIGNKEY relationship with the [Insurance Policy Participant DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-insurancepolicyparticipantdmo-dmo.md) `Id` field.
- **ParticipantId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ClaimId](#claimid)
- [ClaimParticipantRoleId](#claimparticipantroleid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InsurancePolicyParticipantId](#insurancepolicyparticipantid)
- [InternalOrganizationId](#internalorganizationid)
- [IsInjured](#isinjured)
- [KQ_ClaimId](#kq_claimid)
- [KQ_ClaimParticipantRoleId](#kq_claimparticipantroleid)
- [KQ_Id](#kq_id)
- [KQ_InsurancePolicyParticipantId](#kq_insurancepolicyparticipantid)
- [KQ_ParticipantId](#kq_participantid)
- [KQ_ParticipantQualificationCodeId](#kq_participantqualificationcodeid)
- [Name](#name)
- [ParticipantId](#participantid)
- [ParticipantObject](#participantobject)
- [ParticipantQualificationCodeId](#participantqualificationcodeid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ClaimId

- **Field API Name:** `ssot__ClaimId__c`
- **Data Type:** TEXT
- **Description:** Reference to the parent claim.

### ClaimParticipantRoleId

- **Field API Name:** `ssot__ClaimParticipantRoleId__c`
- **Data Type:** TEXT
- **Description:** The role of the claim participant. For example, witness, victim, defendant, claimant.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ClaimParticipant record. Maximum size is 15 characters.

### InsurancePolicyParticipantId

- **Field API Name:** `ssot__InsurancePolicyParticipantId__c`
- **Data Type:** TEXT
- **Description:** Reference to the related Insurance Policy Participant.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsInjured

- **Field API Name:** `ssot__IsInjured__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the participant is injured.

### KQ_ClaimId

- **Field API Name:** `KQ_ClaimId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ClaimId

### KQ_ClaimParticipantRoleId

- **Field API Name:** `KQ_ClaimParticipantRoleId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ClaimParticipantRoleId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_InsurancePolicyParticipantId

- **Field API Name:** `KQ_InsurancePolicyParticipantId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for InsurancePolicyParticipantId

### KQ_ParticipantId

- **Field API Name:** `KQ_ParticipantId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParticipantId

### KQ_ParticipantQualificationCodeId

- **Field API Name:** `KQ_ParticipantQualificationCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParticipantQualificationCodeId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the claim participant.

### ParticipantId

- **Field API Name:** `ssot__ParticipantId__c`
- **Data Type:** TEXT
- **Description:** Reference to the claim participant, such as the ID for an Account or Contact.

### ParticipantObject

- **Field API Name:** `ssot__ParticipantObject__c`
- **Data Type:** TEXT
- **Description:** Name of the object the poly lookup points to. For example, Account, AccountContact.

### ParticipantQualificationCodeId

- **Field API Name:** `ssot__ParticipantQualificationCodeId__c`
- **Data Type:** TEXT
- **Description:** The qualification of the participant. Ex.
