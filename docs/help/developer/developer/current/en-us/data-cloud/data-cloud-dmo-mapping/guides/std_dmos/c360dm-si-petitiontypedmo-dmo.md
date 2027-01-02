---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ca629b36a58b37fcc3ea20617eddfd79ed82a4b1862f8942379724e8e4e9c70c
title: Petition Type DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-petitiontypedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-petitiontypedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9972c4d5ced313a4441d3744bb21a12bf5e740e341ae63f3d75c1c5fc872ff8b
products:
  - Data 360
---
# Petition Type DMO

Represents information about a petition type.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `PetitionType_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **RegulationId** has a FOREIGNKEY relationship with the [Regulation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-regulationdmo-dmo.md) `Id` field.
- **RegulatoryAuthorityId** has a FOREIGNKEY relationship with the [Regulatory Authority DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-regulatoryauthoritydmo-dmo.md) `Id` field.


## Fields

- [Category](#category)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EffectiveFromDate](#effectivefromdate)
- [EffectiveToDate](#effectivetodate)
- [ExternalUrl](#externalurl)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [KQ_Id](#kq_id)
- [KQ_RegulationId](#kq_regulationid)
- [KQ_RegulatoryAuthorityId](#kq_regulatoryauthorityid)
- [PetitionGroup](#petitiongroup)
- [PetitionTypeName](#petitiontypename)
- [RegulationId](#regulationid)
- [RegulatoryAuthorityId](#regulatoryauthorityid)
- [SubGroup](#subgroup)
- [SubjectText](#subjecttext)
- [UsageType](#usagetype)

### Category

- **Field API Name:** `Category__c`
- **Data Type:** TEXT
- **Description:** Specifies the category of the Petition Type.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EffectiveFromDate

- **Field API Name:** `EffectiveFromDate__c`
- **Data Type:** DATEONLY
- **Description:** The date from which the Petition Type is effective.

### EffectiveToDate

- **Field API Name:** `EffectiveToDate__c`
- **Data Type:** DATEONLY
- **Description:** The date until which the Petition Type is effective.

### ExternalUrl

- **Field API Name:** `ExternalUrl__c`
- **Data Type:** URL
- **Description:** The external URL of the Petition Type.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the Petition Type is active (true) or not (false).

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_RegulationId

- **Field API Name:** `KQ_RegulationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RegulationId

### KQ_RegulatoryAuthorityId

- **Field API Name:** `KQ_RegulatoryAuthorityId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RegulatoryAuthorityId

### PetitionGroup

- **Field API Name:** `PetitionGroup__c`
- **Data Type:** TEXT
- **Description:** Specifies the type of the Petition Type.

### PetitionTypeName

- **Field API Name:** `PetitionTypeName__c`
- **Data Type:** TEXT
- **Description:** The name of the Petition Type

### RegulationId

- **Field API Name:** `RegulationId__c`
- **Data Type:** TEXT
- **Description:** The Regulation related to the Petition Type.

### RegulatoryAuthorityId

- **Field API Name:** `RegulatoryAuthorityId__c`
- **Data Type:** TEXT
- **Description:** The Regulatory Authority related to the Petition Type.

### SubGroup

- **Field API Name:** `SubGroup__c`
- **Data Type:** TEXT
- **Description:** Specifies the subtype of the Petition Type.

### SubjectText

- **Field API Name:** `SubjectText__c`
- **Data Type:** TEXT
- **Description:** The subject of the Petition Type.

### UsageType

- **Field API Name:** `UsageType__c`
- **Data Type:** TEXT
- **Description:** Specifies the usage type of the Petition Type.
