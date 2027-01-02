---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 847c464607afeee5aed0b755a1617b7de95cf754b77afeda4890abcacb2bf85a
title: Regulatory Code Relation DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-regulatorycoderelationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-regulatorycoderelationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 60a960037d4ebfc8fc52d4c1e48d16b9c442360738a478ab82089f03a9fcba21
products:
  - Data 360
---
# Regulatory Code Relation DMO

## Object Properties

**Object API Name:** `ssot__RegulatoryCodeRelation__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ReferenceObjectId** has a FOREIGNKEY relationship with the [Assessment Question Version DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assessmentquestionversiondmo-dmo.md) `Id` field.
- **RegulatoryCodeId** has a FOREIGNKEY relationship with the [Regulatory Code DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-regulatorycodedmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_ReferenceObjectId](#kq_referenceobjectid)
- [KQ_RegulatoryCodeId](#kq_regulatorycodeid)
- [Name](#name)
- [ReferenceObjectId](#referenceobjectid)
- [ReferenceObjectName](#referenceobjectname)
- [RegulatoryCodeId](#regulatorycodeid)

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

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this RegulatoryCodeRelation record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ReferenceObjectId

- **Field API Name:** `KQ_ReferenceObjectId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReferenceObjectId

### KQ_RegulatoryCodeId

- **Field API Name:** `KQ_RegulatoryCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RegulatoryCodeId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the regulatory code use.

### ReferenceObjectId

- **Field API Name:** `ssot__ReferenceObjectId__c`
- **Data Type:** TEXT
- **Description:** The record that's related to the regulatory code use record.

### ReferenceObjectName

- **Field API Name:** `ssot__ReferenceObjectName__c`
- **Data Type:** TEXT
- **Description:** Name of the reference object. For example, AssessmentQuestionVersion.

### RegulatoryCodeId

- **Field API Name:** `ssot__RegulatoryCodeId__c`
- **Data Type:** TEXT
- **Description:** Reference to the parent Regulation Code.
