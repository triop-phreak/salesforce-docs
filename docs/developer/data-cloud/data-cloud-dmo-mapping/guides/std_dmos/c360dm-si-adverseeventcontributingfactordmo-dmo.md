---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 498b572e34b1a6aad896834e5df6b6b55d65e1acae6ee1ec9c84b8902ea9c8bc
title: Adverse Event Contributing Factor DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-adverseeventcontributingfactordmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-adverseeventcontributingfactordmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3c99a43731f3da48a11b1524faa6b3e2749cbbee25ee9b0c64575e2fba48936a
products:
  - Data 360
---
# Adverse Event Contributing Factor DMO

## Object Properties

**Object API Name:** `ssot__AdverseEventContributingFactor__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ContributingFactorId** has a FOREIGNKEY relationship with the [Medication DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-medicationdmo-dmo.md) `Id` field.
- **ContributingFactorId** has a FOREIGNKEY relationship with the [Diagnostic Summary DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-diagnosticsummarydmo-dmo.md) `Id` field.
- **ContributingFactorId** has a FOREIGNKEY relationship with the [Care Observation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careobservationdmo-dmo.md) `Id` field.
- **ContributingFactorId** has a FOREIGNKEY relationship with the [Allergy Intolerance DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-allergyintolerancedmo-dmo.md) `Id` field.
- **ContributingFactorCodeId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **ContributingFactorCodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **AdverseEventId** has a FOREIGNKEY relationship with the [Adverse Event DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-adverseeventdmo-dmo.md) `Id` field.
- **ContributingFactorId** has a FOREIGNKEY relationship with the [Patient Registered Device DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientregistereddevicedmo-dmo.md) `Id` field.
- **ContributingFactorId** has a FOREIGNKEY relationship with the [Patient Medication Statement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientmedicationstatementdmo-dmo.md) `Id` field.
- **ContributingFactorId** has a FOREIGNKEY relationship with the [Patient Immunization DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientimmunizationdmo-dmo.md) `Id` field.
- **ContributingFactorId** has a FOREIGNKEY relationship with the [Patient Health Condition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patienthealthconditiondmo-dmo.md) `Id` field.


## Fields

- [AdverseEventId](#adverseeventid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContributingFactorCodeId](#contributingfactorcodeid)
- [ContributingFactorCodeObject](#contributingfactorcodeobject)
- [ContributingFactorId](#contributingfactorid)
- [ContributingFactorObject](#contributingfactorobject)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AdverseEventId](#kq_adverseeventid)
- [KQ_ContributingFactorCodeId](#kq_contributingfactorcodeid)
- [KQ_ContributingFactorId](#kq_contributingfactorid)
- [KQ_Id](#kq_id)

### AdverseEventId

- **Field API Name:** `ssot__AdverseEventId__c`
- **Data Type:** TEXT
- **Description:** The ID of the Adverse Event associated with the Adverse Event Contributing Factor.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContributingFactorCodeId

- **Field API Name:** `ssot__ContributingFactorCodeId__c`
- **Data Type:** TEXT
- **Description:** The code of the Adverse Event Contributing Factor.

### ContributingFactorCodeObject

- **Field API Name:** `ssot__ContributingFactorCodeObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the Contributing Factor Code field record for the Adverse Event Contributing Factor.

### ContributingFactorId

- **Field API Name:** `ssot__ContributingFactorId__c`
- **Data Type:** TEXT
- **Description:** The contrubuting factor of the Adverse Event.

### ContributingFactorObject

- **Field API Name:** `ssot__ContributingFactorObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the Contributing Factor field record for the Adverse Effect Contributing Factor.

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
- **Description:** Required. A unique, system-generated identifier for the AdverseEventContributingFactor record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AdverseEventId

- **Field API Name:** `KQ_AdverseEventId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AdverseEventId

### KQ_ContributingFactorCodeId

- **Field API Name:** `KQ_ContributingFactorCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContributingFactorCodeId

### KQ_ContributingFactorId

- **Field API Name:** `KQ_ContributingFactorId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContributingFactorId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id
