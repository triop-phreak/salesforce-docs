---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 174c3471b764b29d1f1524590491095648ce2491ad5758861ca0cd3e8a4c77cc
title: Adverse Event Supporting Information DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-adverseeventsupportinfodmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-adverseeventsupportinfodmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf0f439e3107c2bca95cba3077be325e84082943eb41d461983548ca2df6c91f
products:
  - Data 360
---
# Adverse Event Supporting Information DMO

## Object Properties

**Object API Name:** `ssot__AdverseEventSupportInfo__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **SupportingInformationId** has a FOREIGNKEY relationship with the [Patient Immunization DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientimmunizationdmo-dmo.md) `Id` field.
- **SupportingInformationId** has a FOREIGNKEY relationship with the [Medication DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-medicationdmo-dmo.md) `Id` field.
- **SupportingInformationId** has a FOREIGNKEY relationship with the [Diagnostic Summary DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-diagnosticsummarydmo-dmo.md) `Id` field.
- **SupportingInformationId** has a FOREIGNKEY relationship with the [Care Observation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careobservationdmo-dmo.md) `Id` field.
- **SupportingInformationId** has a FOREIGNKEY relationship with the [Allergy Intolerance DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-allergyintolerancedmo-dmo.md) `Id` field.
- **SupportingInformationCodeId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **SupportingInformationCodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **SupportingInformationId** has a FOREIGNKEY relationship with the [Patient Medication Statement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientmedicationstatementdmo-dmo.md) `Id` field.


## Fields

- [AdverseEventId](#adverseeventid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_SupportingInformationCodeId](#kq_supportinginformationcodeid)
- [KQ_SupportingInformationId](#kq_supportinginformationid)
- [SupportingInformationCodeId](#supportinginformationcodeid)
- [SupportingInformationCodeObject](#supportinginformationcodeobject)
- [SupportingInformationId](#supportinginformationid)
- [SupportingInformationObject](#supportinginformationobject)

### AdverseEventId

- **Field API Name:** `ssot__AdverseEventId__c`
- **Data Type:** TEXT
- **Description:** The Adverse Event associated with the Adverse Event Supporting Info.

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
- **Description:** Required. A unique, system-generated identifier for the AdverseEventSupportInfo record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_SupportingInformationCodeId

- **Field API Name:** `KQ_SupportingInformationCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SupportingInformationCodeId

### KQ_SupportingInformationId

- **Field API Name:** `KQ_SupportingInformationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SupportingInformationId

### SupportingInformationCodeId

- **Field API Name:** `ssot__SupportingInformationCodeId__c`
- **Data Type:** TEXT
- **Description:** The ID code of the supporting information for the Adverse Event Support Info.

### SupportingInformationCodeObject

- **Field API Name:** `ssot__SupportingInformationCodeObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the Supporting Information Code field record for the Adverse Event Support Info.

### SupportingInformationId

- **Field API Name:** `ssot__SupportingInformationId__c`
- **Data Type:** TEXT
- **Description:** The ID of the supporting information for the Adverse Event Support Info.

### SupportingInformationObject

- **Field API Name:** `ssot__SupportingInformationObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the Supporting Information field record for the Adverse Event Support Info.
