---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0f34bd05dadc5dce5beb3abab1db2237fcf8515e67127fe8d391555b60981504
title: Case Episode DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-caseepisodedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-caseepisodedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0290b077d79afb94d96e1023a56e900d504f120c05b348399e137843e3a7f856
products:
  - Data 360
---
# Case Episode DMO

## Object Properties

**Object API Name:** `ssot__CaseEpisode__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **SubjectId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **EpisodeReason** has a FOREIGNKEY relationship with the [Case Proceeding Result DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-caseproceedingresultdmo-dmo.md) `Id` field.
- **EpisodeAccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **Case** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.
- **Address** has a FOREIGNKEY relationship with the [Address DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-addressdmo-dmo.md) `Id` field.
- **SubjectId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **RelatedEpisodeId** has a FOREIGNKEY relationship with the [Case Episode DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-caseepisodedmo-dmo.md) `Id` field.


## Fields

- [Address](#address)
- [Case](#case)
- [CaseEpisodeStatus](#caseepisodestatus)
- [CaseEpisodeSubType](#caseepisodesubtype)
- [CaseEpisodeType](#caseepisodetype)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EndDateTime](#enddatetime)
- [EpisodeAccountId](#episodeaccountid)
- [EpisodeReason](#episodereason)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Address](#kq_address)
- [KQ_Case](#kq_case)
- [KQ_EpisodeAccountId](#kq_episodeaccountid)
- [KQ_EpisodeReason](#kq_episodereason)
- [KQ_Id](#kq_id)
- [KQ_RelatedEpisodeId](#kq_relatedepisodeid)
- [KQ_SubjectId](#kq_subjectid)
- [RelatedEpisodeId](#relatedepisodeid)
- [StartDateTime](#startdatetime)
- [StatusChangeReason](#statuschangereason)
- [SubjectId](#subjectid)

### Address

- **Field API Name:** `ssot__Address__c`
- **Data Type:** TEXT
- **Description:** The address where the subject is being removed from or placed at.

### Case

- **Field API Name:** `ssot__Case__c`
- **Data Type:** TEXT
- **Description:** The case associated with the case episode.

### CaseEpisodeStatus

- **Field API Name:** `ssot__CaseEpisodeStatus__c`
- **Data Type:** TEXT
- **Description:** Specfies the status of the case episode. For example, Open, In Progress, Closed.

### CaseEpisodeSubType

- **Field API Name:** `ssot__CaseEpisodeSubType__c`
- **Data Type:** TEXT
- **Description:** The subtypes of the case episode. For example, Home Parents, Specified Relative, Forster Care Organization, Foster Care Family, Prison.

### CaseEpisodeType

- **Field API Name:** `ssot__CaseEpisodeType__c`
- **Data Type:** TEXT
- **Description:** The types of case episode. For example, Detention, Probation, Removal, Eviction, Suspension, Revocation, Placement.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** The description of the case episode.

### EndDateTime

- **Field API Name:** `ssot__EndDateTime__c`
- **Data Type:** DATETIME
- **Description:** End date of the case episode.

### EpisodeAccountId

- **Field API Name:** `ssot__EpisodeAccountId__c`
- **Data Type:** TEXT
- **Description:** Specifies business or person account who are involved in the removal or placement of the subject.

### EpisodeReason

- **Field API Name:** `ssot__EpisodeReason__c`
- **Data Type:** TEXT
- **Description:** The situation that led to the case episode.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this CaseEpisode record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Address

- **Field API Name:** `KQ_Address__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Address

### KQ_Case

- **Field API Name:** `KQ_Case__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Case

### KQ_EpisodeAccountId

- **Field API Name:** `KQ_EpisodeAccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EpisodeAccountId

### KQ_EpisodeReason

- **Field API Name:** `KQ_EpisodeReason__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EpisodeReason

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_RelatedEpisodeId

- **Field API Name:** `KQ_RelatedEpisodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RelatedEpisodeId

### KQ_SubjectId

- **Field API Name:** `KQ_SubjectId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SubjectId

### RelatedEpisodeId

- **Field API Name:** `ssot__RelatedEpisodeId__c`
- **Data Type:** TEXT
- **Description:** The relationship between all related case episodes.

### StartDateTime

- **Field API Name:** `ssot__StartDateTime__c`
- **Data Type:** DATETIME
- **Description:** Start date of the case episode.

### StatusChangeReason

- **Field API Name:** `ssot__StatusChangeReason__c`
- **Data Type:** TEXT
- **Description:** The reason for changing the status of the case episode.

### SubjectId

- **Field API Name:** `ssot__SubjectId__c`
- **Data Type:** TEXT
- **Description:** The subject involved in the case episode.
