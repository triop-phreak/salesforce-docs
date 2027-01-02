---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c5ace10a4883f9b2f2ead5bd2b2fdfea0983b229f10c73bccafdd4cc69a1f5a5
title: Claim Item Participant DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-claimitemparticipantdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-claimitemparticipantdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f51937e94369b4cf529b5f59c7e308a95506a9d8a00828f80f06ee50a506730f
products:
  - Data 360
---
# Claim Item Participant DMO

## Object Properties

**Object API Name:** `ssot__ClaimItemParticipant__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ClaimItemId** has a FOREIGNKEY relationship with the [Claim Item DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-claimitemdmo-dmo.md) `Id` field.
- **ClaimParticipantId** has a FOREIGNKEY relationship with the [Claim Participant DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-claimparticipantdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ClaimItemId](#claimitemid)
- [ClaimParticipantId](#claimparticipantid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsResponsible](#isresponsible)
- [KQ_ClaimItemId](#kq_claimitemid)
- [KQ_ClaimParticipantId](#kq_claimparticipantid)
- [KQ_Id](#kq_id)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ClaimItemId

- **Field API Name:** `ssot__ClaimItemId__c`
- **Data Type:** TEXT
- **Description:** Repersents the claim item.

### ClaimParticipantId

- **Field API Name:** `ssot__ClaimParticipantId__c`
- **Data Type:** TEXT
- **Description:** The participant who is related to claim item.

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
- **Description:** Required. A unique, system-generated identifier for this ClaimItemParticipant record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsResponsible

- **Field API Name:** `ssot__IsResponsible__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the participant is responsible/lead for related claim item.

### KQ_ClaimItemId

- **Field API Name:** `KQ_ClaimItemId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ClaimItemId

### KQ_ClaimParticipantId

- **Field API Name:** `KQ_ClaimParticipantId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ClaimParticipantId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id
