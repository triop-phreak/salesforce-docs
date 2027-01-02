---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 98763f7c32f3937d3ca943599f16981b54fada5bd1d9b8e21adfae929a489083
title: Adverse Event Action DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-adverseeventactiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-adverseeventactiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a2b54b1f6288133ee633608e8f2096f28b33db67d9d19def4a4e6f2cd5f4990d
products:
  - Data 360
---
# Adverse Event Action DMO

## Object Properties

**Object API Name:** `ssot__AdverseEventAction__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ActionReferenceId** has a FOREIGNKEY relationship with the [Patient Immunization DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientimmunizationdmo-dmo.md) `Id` field.
- **ActionReferenceId** has a FOREIGNKEY relationship with the [Medication DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-medicationdmo-dmo.md) `Id` field.
- **ActionReferenceId** has a FOREIGNKEY relationship with the [Diagnostic Summary DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-diagnosticsummarydmo-dmo.md) `Id` field.
- **ActionCodeId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **AdverseEventId** has a FOREIGNKEY relationship with the [Adverse Event DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-adverseeventdmo-dmo.md) `Id` field.
- **ActionReferenceId** has a FOREIGNKEY relationship with the [Patient Medication Request DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientmedicationrequestdmo-dmo.md) `Id` field.
- **ActionReferenceId** has a FOREIGNKEY relationship with the [Patient Medical Procedure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientmedicalproceduredmo-dmo.md) `Id` field.
- **ActionCodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.


## Fields

- [ActionCodeId](#actioncodeid)
- [ActionCodeObject](#actioncodeobject)
- [ActionReferenceId](#actionreferenceid)
- [ActionReferenceObject](#actionreferenceobject)
- [ActionType](#actiontype)
- [AdverseEventId](#adverseeventid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ActionCodeId](#kq_actioncodeid)
- [KQ_ActionReferenceId](#kq_actionreferenceid)
- [KQ_AdverseEventId](#kq_adverseeventid)
- [KQ_Id](#kq_id)

### ActionCodeId

- **Field API Name:** `ssot__ActionCodeId__c`
- **Data Type:** TEXT
- **Description:** The action code of the Adverse Event Action.

### ActionCodeObject

- **Field API Name:** `ssot__ActionCodeObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the Action Code field record for the Adverse Event Action.

### ActionReferenceId

- **Field API Name:** `ssot__ActionReferenceId__c`
- **Data Type:** TEXT
- **Description:** The action that causes the Adverse Event.

### ActionReferenceObject

- **Field API Name:** `ssot__ActionReferenceObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the Action Reference field record for the Adverse Event Action.

### ActionType

- **Field API Name:** `ssot__ActionType__c`
- **Data Type:** TEXT
- **Description:** The type of action that contributed to the Adverse Event.

### AdverseEventId

- **Field API Name:** `ssot__AdverseEventId__c`
- **Data Type:** TEXT
- **Description:** The adverse event for the Adverse Event Action.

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
- **Description:** Required. A unique, system-generated identifier for the AdverseEventAction record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ActionCodeId

- **Field API Name:** `KQ_ActionCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ActionCodeId

### KQ_ActionReferenceId

- **Field API Name:** `KQ_ActionReferenceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ActionReferenceId

### KQ_AdverseEventId

- **Field API Name:** `KQ_AdverseEventId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AdverseEventId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id
