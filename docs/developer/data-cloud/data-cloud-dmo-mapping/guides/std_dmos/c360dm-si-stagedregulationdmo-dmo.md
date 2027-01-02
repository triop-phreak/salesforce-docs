---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 536ecc71195089bae1858a32e15c203ef7d4ab5c136b7ec59aa9d8f8944adc9f
title: Staged Regulation DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-stagedregulationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-stagedregulationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 882400ef2357560a26450e1da120340bab50bd528120e35739b77ae95c3a3027
products:
  - Data 360
---
# Staged Regulation DMO

Represents a regulation ingested from external source.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `StagedRegulation_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ChangeType](#changetype)
- [ComplianceDate](#compliancedate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EffectiveDate](#effectivedate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IssuanceDate](#issuancedate)
- [IssuanceTitle](#issuancetitle)
- [JurisdictionName](#jurisdictionname)
- [KQ_Id](#kq_id)
- [ProviderName](#providername)
- [PublishStatus](#publishstatus)
- [RegulationCategoryName](#regulationcategoryname)
- [RegulationName](#regulationname)
- [RegulationSourceId](#regulationsourceid)
- [RegulationTypeName](#regulationtypename)
- [RegulationVersion](#regulationversion)
- [RegulatoryAuthorityName](#regulatoryauthorityname)
- [RegulatoryAuthorityUrl](#regulatoryauthorityurl)
- [SourceSystemUrl](#sourcesystemurl)
- [Title](#title)
- [UpdatedDate](#updateddate)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ChangeType

- **Field API Name:** `ChangeType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the change type.

### ComplianceDate

- **Field API Name:** `ComplianceDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the compliance date.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EffectiveDate

- **Field API Name:** `EffectiveDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the effective date.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IssuanceDate

- **Field API Name:** `IssuanceDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the suance date.

### IssuanceTitle

- **Field API Name:** `IssuanceTitle__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the issuance title.

### JurisdictionName

- **Field API Name:** `JurisdictionName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the jurisdiction name.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### ProviderName

- **Field API Name:** `ProviderName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the provider name.

### PublishStatus

- **Field API Name:** `PublishStatus__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the publish status.

### RegulationCategoryName

- **Field API Name:** `RegulationCategoryName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the regulation category name.

### RegulationName

- **Field API Name:** `RegulationName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the regulation name.

### RegulationSourceId

- **Field API Name:** `RegulationSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### RegulationTypeName

- **Field API Name:** `RegulationTypeName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the regulation type name.

### RegulationVersion

- **Field API Name:** `RegulationVersion__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the regulation version.

### RegulatoryAuthorityName

- **Field API Name:** `RegulatoryAuthorityName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the regulatory authority name.

### RegulatoryAuthorityUrl

- **Field API Name:** `RegulatoryAuthorityUrl__c`
- **Data Type:** URL
- **Description:** The URL for regulatory authority url.

### SourceSystemUrl

- **Field API Name:** `SourceSystemUrl__c`
- **Data Type:** URL
- **Description:** The URL for source system url.

### Title

- **Field API Name:** `Title__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the title.

### UpdatedDate

- **Field API Name:** `UpdatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the updated date.
