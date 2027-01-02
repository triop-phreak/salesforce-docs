---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1348aa56f0225cdd40afa89c7d7e84b01dd3a65721dddda72e427b187efa2825
title: Regulation DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-regulationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-regulationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fb7342d7bb9297156f80d65cbacc3413f45c21b88f7e14c759b566bcb60497cc
products:
  - Data 360
---
# Regulation DMO

## Object Properties

**Object API Name:** `ssot__Regulation__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **RegulationManagerId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **RegulatoryAuthorityId** has a FOREIGNKEY relationship with the [Regulatory Authority DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-regulatoryauthoritydmo-dmo.md) `Id` field.
- **RegulationManagerId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CommentsText](#commentstext)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_RegulationManagerId](#kq_regulationmanagerid)
- [KQ_RegulatoryAuthorityId](#kq_regulatoryauthorityid)
- [LastVersionNumber](#lastversionnumber)
- [Name](#name)
- [ReferenceDocumentsLinks](#referencedocumentslinks)
- [RegulationManagerId](#regulationmanagerid)
- [RegulationManagerObject](#regulationmanagerobject)
- [RegulatoryAuthorityId](#regulatoryauthorityid)
- [Scope](#scope)
- [UsageType](#usagetype)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CommentsText

- **Field API Name:** `ssot__CommentsText__c`
- **Data Type:** TEXT
- **Description:** Additional comments about the regulation.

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
- **Description:** The description of the regulation.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this Regulation record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_RegulationManagerId

- **Field API Name:** `KQ_RegulationManagerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RegulationManagerId

### KQ_RegulatoryAuthorityId

- **Field API Name:** `KQ_RegulatoryAuthorityId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RegulatoryAuthorityId

### LastVersionNumber

- **Field API Name:** `ssot__LastVersionNumber__c`
- **Data Type:** DOUBLE
- **Description:** The number of the last regulation version.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Required. The primary name or label for this Regulation record. Maximum size is 255 characters.

### ReferenceDocumentsLinks

- **Field API Name:** `ssot__ReferenceDocumentsLinks__c`
- **Data Type:** TEXT
- **Description:** The links to official texts and relevant documents, such as regulatory texts, guidance documents, interpretations or official communications from regulatory authorities.

### RegulationManagerId

- **Field API Name:** `ssot__RegulationManagerId__c`
- **Data Type:** TEXT
- **Description:** The individual within the organization responsible for and associated with the regulation.

### RegulationManagerObject

- **Field API Name:** `ssot__RegulationManagerObject__c`
- **Data Type:** TEXT
- **Description:** The individual record's object associated with the regulation.

### RegulatoryAuthorityId

- **Field API Name:** `ssot__RegulatoryAuthorityId__c`
- **Data Type:** TEXT
- **Description:** The regulatory authority associated with the regulation.

### Scope

- **Field API Name:** `ssot__Scope__c`
- **Data Type:** TEXT
- **Description:** The areas or domains covered by the regulation, including securities, banking, and data privacy.

### UsageType

- **Field API Name:** `ssot__UsageType__c`
- **Data Type:** TEXT
- **Description:** The application using regulation to populate data. Example values include Compliance.
