---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 77c658d2f8fadf176acb31e80e130b5e4b32ca1e3fe00ff2a15421d88930987a
title: Adverse Event Identifier DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-adverseeventidentifierdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-adverseeventidentifierdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d3805ac611c1a86f217b04702ef1f8f781e83d0486b79909254e38993fa4046
products:
  - Data 360
---
# Adverse Event Identifier DMO

## Object Properties

**Object API Name:** `ssot__AdverseEventIdentifier__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **IdentifierTypeCodeId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **IdentifierTypeCodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **AdverseEventId** has a FOREIGNKEY relationship with the [Adverse Event DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-adverseeventdmo-dmo.md) `Id` field.
- **IssuingAuthorityId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.


## Fields

- [AdverseEventId](#adverseeventid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EffectiveEndDateTime](#effectiveenddatetime)
- [EffectiveStartDateTime](#effectivestartdatetime)
- [Id](#id)
- [IdentifierKeyText](#identifierkeytext)
- [IdentifierTypeCodeId](#identifiertypecodeid)
- [IdentifierTypeCodeObject](#identifiertypecodeobject)
- [IdentifierUsageType](#identifierusagetype)
- [IdentifierValueText](#identifiervaluetext)
- [InternalOrganizationId](#internalorganizationid)
- [IssuingAuthorityId](#issuingauthorityid)
- [KQ_AdverseEventId](#kq_adverseeventid)
- [KQ_Id](#kq_id)
- [KQ_IdentifierTypeCodeId](#kq_identifiertypecodeid)
- [KQ_IssuingAuthorityId](#kq_issuingauthorityid)
- [Name](#name)

### AdverseEventId

- **Field API Name:** `ssot__AdverseEventId__c`
- **Data Type:** TEXT
- **Description:** The ID of the parent event for the Adverse Event.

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

### EffectiveEndDateTime

- **Field API Name:** `ssot__EffectiveEndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the Adverse Event Identifier is no longer valid.

### EffectiveStartDateTime

- **Field API Name:** `ssot__EffectiveStartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the Adverse Event Identifier becomes valid.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for the AdverseEventIdentifier record. Maximum size is 15 characters.

### IdentifierKeyText

- **Field API Name:** `ssot__IdentifierKeyText__c`
- **Data Type:** TEXT
- **Description:** A unique key assigned to the Adverse Event Identifier record. A calculated field.

### IdentifierTypeCodeId

- **Field API Name:** `ssot__IdentifierTypeCodeId__c`
- **Data Type:** TEXT
- **Description:** The system-defined code for the type of the Adverse Event Identifier.

### IdentifierTypeCodeObject

- **Field API Name:** `ssot__IdentifierTypeCodeObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the Identifier Type Code field record for the Adverse Event Identifier.

### IdentifierUsageType

- **Field API Name:** `ssot__IdentifierUsageType__c`
- **Data Type:** TEXT
- **Description:** The usafe type of use of the Adverse Event Identifier.

### IdentifierValueText

- **Field API Name:** `ssot__IdentifierValueText__c`
- **Data Type:** TEXT
- **Description:** The value text of the Adverse Event Identifier.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IssuingAuthorityId

- **Field API Name:** `ssot__IssuingAuthorityId__c`
- **Data Type:** TEXT
- **Description:** The ID of the authorized body that sued the Adverse Event Identifier.

### KQ_AdverseEventId

- **Field API Name:** `KQ_AdverseEventId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AdverseEventId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_IdentifierTypeCodeId

- **Field API Name:** `KQ_IdentifierTypeCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IdentifierTypeCodeId

### KQ_IssuingAuthorityId

- **Field API Name:** `KQ_IssuingAuthorityId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IssuingAuthorityId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Adverse Event Identifier.
